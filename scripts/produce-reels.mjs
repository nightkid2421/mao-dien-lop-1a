import { mkdir, writeFile, readFile, rm, stat, access } from 'node:fs/promises';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { REELS_CATALOG } from '../marketing/reels-catalog.mjs';

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'marketing', 'output');
const VOICES_DIR = path.join(ROOT, 'marketing', 'voices');
const BGM_PATH = path.join(ROOT, 'marketing', 'bgm.mp3');
const TMP_DIR = path.join(OUT_DIR, '.tmp');
const PORT = 5194;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function loadDotEnv() {
  try {
    const raw = await readFile(path.join(ROOT, '.env'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  } catch { /* optional */ }
}

const args = new Map(
  process.argv.slice(2).map(arg => {
    const [k, v = 'true'] = arg.replace(/^--/, '').split('=');
    return [k, v];
  })
);
const onlyId = args.get('only') || null;
const noVoice = args.get('no-voice') === 'true';
const voiceName = args.get('voice') || null;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status === 200) return;
    } catch { /* retry */ }
    await new Promise(r => setTimeout(r, 250));
  }
  throw new Error(`Vite server did not respond at ${url}`);
}

async function injectReelOverlay(page) {
  await page.evaluate(() => {
    if (document.getElementById('reel-hud')) return;
    const style = document.createElement('style');
    style.textContent = `
      /* Hide cluttered mobile UI during Reels capture so the 3D world shines cleanly */
      .public-nav, .mobile-pad, #sync-status, .yard-music, .controls, footer, #toast, .student-chat, .location, .intro {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      header {
        background: linear-gradient(180deg, rgba(8,24,18,0.72) 0%, rgba(8,24,18,0) 100%) !important;
        border: 0 !important;
        box-shadow: none !important;
      }
      #reel-hud {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 130px 44px 235px;
        box-sizing: border-box;
        font-family: "Be Vietnam Pro", system-ui, -apple-system, sans-serif;
      }
      #reel-badge {
        align-self: center;
        background: rgba(11, 28, 22, 0.88);
        border: 1.5px solid rgba(74, 222, 128, 0.72);
        color: #86efac;
        padding: 8px 18px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 1.2px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.42);
        transform: translateY(0);
        transition: opacity 0.28s ease, transform 0.28s ease;
      }
      #reel-card {
        align-self: center;
        width: 100%;
        max-width: 440px;
        background: rgba(9, 24, 18, 0.86);
        border: 1.5px solid rgba(254, 240, 138, 0.55);
        border-radius: 22px;
        padding: 18px 20px;
        text-align: center;
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52);
        backdrop-filter: blur(12px);
        transition: opacity 0.28s ease, transform 0.28s ease;
      }
      #reel-caption {
        margin: 0;
        color: #ffffff;
        font-size: 23px;
        line-height: 1.28;
        font-weight: 800;
        text-shadow: 0 2px 10px rgba(0,0,0,0.6);
      }
      #reel-sub {
        margin: 8px 0 0;
        color: #fef08a;
        font-size: 14px;
        line-height: 1.4;
        font-weight: 600;
      }
      #reel-hud.fading #reel-badge,
      #reel-hud.fading #reel-card {
        opacity: 0;
        transform: translateY(8px);
      }
    `;
    document.head.appendChild(style);
    const hud = document.createElement('div');
    hud.id = 'reel-hud';
    hud.innerHTML = `<div id="reel-badge"></div><div id="reel-card"><p id="reel-caption"></p><p id="reel-sub"></p></div>`;
    document.body.appendChild(hud);
  });
}

async function showBeat(page, beat) {
  await page.evaluate(b => {
    const hud = document.getElementById('reel-hud');
    if (!hud) return;
    hud.classList.add('fading');
    setTimeout(() => {
      document.getElementById('reel-badge').textContent = b.badge;
      document.getElementById('reel-caption').textContent = b.caption;
      document.getElementById('reel-sub').textContent = b.sub;
      hud.classList.remove('fading');
    }, 180);
  }, beat);
}

async function prepare3DPage(page, initialWorld) {
  await page.addInitScript(world => {
    localStorage.setItem('mao-dien-auth-mode', 'local');
    localStorage.setItem('mao-dien-profile', JSON.stringify({
      name: 'Minh Anh',
      color: '#ec4899',
      avatar: { style: 'girl', grade: 1, hair: 'ponytail', outfit: 'skirt', scarf: true }
    }));
    localStorage.setItem('mao-dien-players', JSON.stringify([{
      name: 'Minh Anh',
      color: '#ec4899',
      score: 12,
      level: 1,
      grade: world.grade || 1,
      subject: 'math',
      world
    }]));
  }, initialWorld);

  await page.route('**/api/auth/me', r => r.fulfill({ status: 401, contentType: 'application/json', body: '{}' }));
  await page.route('**/api/presence', r => r.fulfill({
    contentType: 'application/json',
    body: JSON.stringify({ serverTime: Date.now(), self: { activitySlot: null }, others: [], chat: { mode: 'yard', messages: [] } })
  }));
  await page.route('**/src/main.js*', async route => {
    const response = await route.fetch();
    const code = (await response.text()).replace('new YardMusic({', 'new YardMusic({autoPlay:false,') + `
      window.__reel = {
        setSchool(s, x, z) { activeSchool = s; clearWalk(); player.position.set(x, 0, z); player.rotation.y = Math.PI; },
        walkTo(x, z) { walkCampusTo({ x, z }); },
        enterClass() { enterClass(); },
        sitAt(n) {
          const s = seats.find(item => item.n === n);
          if (!s) return;
          seatNumber = n; seated = true; player.position.set(s.x, 0, s.z); player.rotation.y = Math.PI; updateUI();
        },
        openSubjects() { showSubjects(); },
        closeSubjects() { if (subjectDialog.open) subjectDialog.close(); },
        strikeDrum() { strikeDrum(); }
      };
    `;
    await route.fulfill({ response, body: code });
  });
}

async function runReelScript(page, reel) {
  if (reel.id === '01-truong-hoc-3d-tren-web') {
    await prepare3DPage(page, { mode: 'yard', school: 'primary', position: [0, 0, 10.6] });
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    await injectReelOverlay(page);

    // Beat 1: Morning sunlit schoolyard + walk inside gate
    await showBeat(page, reel.beats[0]);
    await page.evaluate(() => window.__reel.walkTo(0, 3.5));
    await page.waitForTimeout(reel.beats[0].durationMs);

    // Beat 2: Switch lighting Morning -> Noon -> Sunset!
    await showBeat(page, reel.beats[1]);
    await page.waitForTimeout(900);
    await page.click('#atmosphere-button'); // noon
    await page.waitForTimeout(1000);
    await page.click('#atmosphere-button'); // sunset
    await page.waitForTimeout(reel.beats[1].durationMs - 1900);

    // Beat 3: Back to golden morning, strike drum & walk toward teacher
    await showBeat(page, reel.beats[2]);
    await page.click('#atmosphere-button'); // back to morning
    await page.evaluate(() => { window.__reel.strikeDrum(); window.__reel.walkTo(4.4, -4.5); });
    await page.waitForTimeout(reel.beats[2].durationMs);

    // Beat 4: Enter classroom & showcase 40 seats + board
    await showBeat(page, reel.beats[3]);
    await page.evaluate(() => window.__reel.enterClass());
    await page.waitForTimeout(2300);
    await page.evaluate(() => window.__reel.sitAt(20));
    await page.waitForTimeout(reel.beats[3].durationMs - 2300);

    // Beat 5: Closing CTA
    await showBeat(page, reel.beats[4]);
    await page.waitForTimeout(reel.beats[4].durationMs);

  } else if (reel.id === '02-tu-tieu-hoc-sang-thcs') {
    await prepare3DPage(page, { mode: 'yard', school: 'primary', position: [0, 0, 11.2] });
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    await injectReelOverlay(page);

    // Beat 1: Start outside Primary gate walking east toward THCS
    await showBeat(page, reel.beats[0]);
    await page.evaluate(() => window.__reel.walkTo(16, 11.5));
    await page.waitForTimeout(reel.beats[0].durationMs);

    // Beat 2: Arrive at 2-storey THCS courtyard
    await showBeat(page, reel.beats[1]);
    await page.evaluate(() => { window.__reel.setSchool('secondary', 36, 9.8); window.__reel.walkTo(36, 2.5); });
    await page.waitForTimeout(reel.beats[1].durationMs);

    // Beat 3: Switch THCS campus to dramatic Sunset
    await showBeat(page, reel.beats[2]);
    await page.click('#atmosphere-button');
    await page.waitForTimeout(700);
    await page.click('#atmosphere-button');
    await page.waitForTimeout(reel.beats[2].durationMs - 700);

    // Beat 4: Enter Secondary classroom & open 12 subjects picker
    await showBeat(page, reel.beats[3]);
    await page.click('#atmosphere-button');
    await page.evaluate(() => { window.__reel.enterClass(); });
    await page.waitForTimeout(1600);
    await page.evaluate(() => { window.__reel.sitAt(12); window.__reel.openSubjects(); });
    await page.waitForTimeout(reel.beats[3].durationMs - 1600);

    // Beat 5: Closing CTA
    await page.evaluate(() => window.__reel.closeSubjects());
    await showBeat(page, reel.beats[4]);
    await page.waitForTimeout(reel.beats[4].durationMs);

  } else if (reel.id === '03-36-phieu-bai-tap-mien-phi') {
    await page.goto(`${BASE_URL}/hoc-lieu.html`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await injectReelOverlay(page);

    await showBeat(page, reel.beats[0]);
    await page.waitForTimeout(reel.beats[0].durationMs);

    await showBeat(page, reel.beats[1]);
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'smooth' }));
    await page.waitForTimeout(2100);
    await page.evaluate(() => window.scrollTo({ top: 2200, behavior: 'smooth' }));
    await page.waitForTimeout(reel.beats[1].durationMs - 2100);

    await page.goto(`${BASE_URL}/hoc-lieu/toan-5-on-phan-so.html`, { waitUntil: 'networkidle' });
    await injectReelOverlay(page);
    await showBeat(page, reel.beats[2]);
    await page.evaluate(() => window.scrollTo({ top: 460, behavior: 'smooth' }));
    await page.waitForTimeout(1600);
    await page.locator('summary').first().click();
    await page.waitForTimeout(reel.beats[2].durationMs - 1600);

    await showBeat(page, reel.beats[3]);
    await page.waitForTimeout(reel.beats[3].durationMs);
  }
}

async function fileExists(p) {
  try { await access(p); return true; } catch { return false; }
}

// Priority: 1) User's own recorded voice (marketing/voices/<id>.m4a|mp3|wav)
//           2) Local VieNeu-TTS v3 Turbo (48 kHz Vietnamese Neural TTS via uv)
//           3) ElevenLabs / OpenAI Studio Neural TTS (via .env key)
//           4) Clean music-only Reels showcase
async function resolveVoiceover(reel, tmpDir) {
  if (noVoice) return null;

  // 1. Custom human voiceover dropped in marketing/voices/<reel-id>.(m4a|mp3|wav)
  for (const ext of ['m4a', 'mp3', 'wav']) {
    const customPath = path.join(VOICES_DIR, `${reel.id}.${ext}`);
    if (await fileExists(customPath)) {
      console.log(`🎙️  Using human voiceover: marketing/voices/${reel.id}.${ext}`);
      return customPath;
    }
  }

  // 2. Local VieNeu-TTS v3 Turbo (48 kHz natural Vietnamese speech, offline & free via uv)
  const selectedVoice = voiceName || process.env.VIENEU_VOICE || 'Mai Anh';
  const vieneuWav = path.join(tmpDir, `${reel.id}.vieneu.wav`);
  try {
    console.log(`🎙️  Generating VieNeu-TTS v3 Turbo narration (voice: ${selectedVoice})...`);
    const { stdout } = await execFileAsync('uv', [
      'run',
      path.join(ROOT, 'scripts', 'vieneu-tts.py'),
      '--voice', selectedVoice,
      '--text', reel.voiceScript,
      '--out', vieneuWav
    ], { maxBuffer: 10 * 1024 * 1024 });
    if (stdout.trim()) console.log(`   ${stdout.trim().split('\n').pop()}`);
    if (await fileExists(vieneuWav)) return vieneuWav;
  } catch (err) {
    console.warn(`⚠️ VieNeu-TTS failed, trying fallback TTS: ${err.stderr?.trim() || err.message}`);
  }

  // 2. ElevenLabs Neural TTS (natural expressive Vietnamese via eleven_multilingual_v2)
  if (process.env.ELEVENLABS_API_KEY) {
    const voiceId = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
    const outMp3 = path.join(tmpDir, `${reel.id}.voice.mp3`);
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg'
      },
      body: JSON.stringify({
        text: reel.voiceScript,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.45, similarity_boost: 0.78, style: 0.35 }
      })
    });
    if (res.ok) {
      await writeFile(outMp3, Buffer.from(await res.arrayBuffer()));
      console.log('🎙️  Generated ElevenLabs natural voiceover');
      return outMp3;
    }
    console.warn(`⚠️ ElevenLabs TTS failed (${res.status}), falling back to music-only.`);
  }

  // 3. OpenAI Studio TTS (gpt-4o-mini-tts / tts-1-hd)
  if (process.env.OPENAI_API_KEY) {
    const outMp3 = path.join(tmpDir, `${reel.id}.voice.mp3`);
    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: process.env.OPENAI_TTS_VOICE || 'coral',
        input: reel.voiceScript,
        instructions: 'Đọc tiếng Việt tự nhiên, vui tươi, thân thiện như một phụ huynh hoặc giáo viên trẻ đang giới thiệu ngôi trường 3D trên Facebook Reels.'
      })
    });
    if (res.ok) {
      await writeFile(outMp3, Buffer.from(await res.arrayBuffer()));
      console.log('🎙️  Generated OpenAI natural voiceover');
      return outMp3;
    }
    console.warn(`⚠️ OpenAI TTS failed (${res.status}), falling back to music-only.`);
  }

  console.log('🎵 Music-only mode (no robotic TTS). Drop your voice in marketing/voices/<id>.m4a or set ELEVENLABS_API_KEY / OPENAI_API_KEY in .env for studio narration.');
  return null;
}

async function getDurationSec(filePath) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', filePath
  ]);
  return parseFloat(stdout.trim()) || 18;
}

async function renderFinalMp4(rawMp4, voicePath, outMp4) {
  const vidDur = await getDurationSec(rawMp4);
  const targetDur = Math.max(10, Math.min(vidDur, 45)).toFixed(2);
  const hasCustomBgm = await fileExists(BGM_PATH);

  // Warm gentle pentatonic lo-fi music box progression (C-Am-F-G) as clean fallback if marketing/bgm.mp3 isn't provided
  const musicExpr =
    `0.055*sin(2*PI*261.63*t)*exp(-mod(t,1.5)*2.0)` +
    `+0.045*sin(2*PI*329.63*t)*exp(-mod(t+0.375,1.5)*2.2)` +
    `+0.045*sin(2*PI*392.00*t)*exp(-mod(t+0.75,1.5)*2.2)` +
    `+0.035*sin(2*PI*523.25*t)*exp(-mod(t+1.125,1.5)*2.6)` +
    `+0.03*sin(2*PI*130.81*t)*exp(-mod(t,3.0)*0.9)`;

  const ffArgs = ['-y', '-i', rawMp4];
  const fadeOutStart = Math.max(1, Number(targetDur) - 1.4).toFixed(2);

  if (voicePath) {
    ffArgs.push('-i', voicePath);
    if (hasCustomBgm) {
      ffArgs.push('-stream_loop', '-1', '-t', targetDur, '-i', BGM_PATH);
    } else {
      ffArgs.push('-f', 'lavfi', '-t', targetDur, '-i', `aevalsrc='${musicExpr}':s=44100:c=stereo`);
    }
    ffArgs.push(
      '-filter_complex',
      `[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=#0b1c16,fps=30,format=yuv420p[v];` +
      `[1:a]aresample=44100,highpass=f=85,loudnorm=I=-16:TP=-1.5:LRA=11,apad=whole_dur=${targetDur}[vo];` +
      `[2:a]aresample=44100,lowpass=f=3600,volume=${hasCustomBgm ? '0.18' : '0.45'},afade=t=in:d=0.6,afade=t=out:st=${fadeOutStart}:d=1.4[bg];` +
      `[vo][bg]amix=inputs=2:duration=shortest:normalize=0[a]`,
      '-map', '[v]', '-map', '[a]'
    );
  } else {
    if (hasCustomBgm) {
      ffArgs.push('-stream_loop', '-1', '-t', targetDur, '-i', BGM_PATH);
    } else {
      ffArgs.push('-f', 'lavfi', '-t', targetDur, '-i', `aevalsrc='${musicExpr}':s=44100:c=stereo`);
    }
    ffArgs.push(
      '-filter_complex',
      `[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=#0b1c16,fps=30,format=yuv420p[v];` +
      `[1:a]aresample=44100,lowpass=f=4200,volume=${hasCustomBgm ? '0.75' : '0.95'},afade=t=in:d=0.5,afade=t=out:st=${fadeOutStart}:d=1.4[a]`,
      '-map', '[v]', '-map', '[a]'
    );
  }

  ffArgs.push(
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
    '-c:a', 'aac', '-b:a', '128k', '-ar', '44100',
    '-movflags', '+faststart', '-shortest',
    outMp4
  );

  await execFileAsync('ffmpeg', ffArgs);
}

// Capture crisp 1080x1920 frames via Chrome DevTools Protocol (uses system ffmpeg, no Playwright ffmpeg binary needed).
async function startCdpRecorder(page, outVideoPath) {
  const cdp = await page.context().newCDPSession(page);
  const ff = spawn('ffmpeg', [
    '-y',
    '-f', 'image2pipe',
    '-use_wallclock_as_timestamps', '1',
    '-vcodec', 'mjpeg',
    '-i', 'pipe:0',
    '-vf', 'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=#0b1c16,fps=30,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
    outVideoPath
  ], { stdio: ['pipe', 'ignore', 'ignore'] });

  let running = true;
  let lastBuf = null;
  const done = new Promise((resolve, reject) => {
    ff.on('exit', code => (code === 0 ? resolve() : reject(new Error(`ffmpeg recorder exited with ${code}`))));
    ff.on('error', reject);
  });

  // Push steady frames to ffmpeg (~15-20 fps wallclock) so even static UI moments advance smoothly in real time
  const ticker = setInterval(() => {
    if (running && lastBuf && ff.stdin.writable) {
      ff.stdin.write(lastBuf);
    }
  }, 66);

  cdp.on('Page.screencastFrame', async ({ data, sessionId }) => {
    if (running) {
      lastBuf = Buffer.from(data, 'base64');
      if (ff.stdin.writable) ff.stdin.write(lastBuf);
    }
    try { await cdp.send('Page.screencastFrameAck', { sessionId }); } catch { /* closing */ }
  });

  await cdp.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 92,
    maxWidth: 1080,
    maxHeight: 1920,
    everyNthFrame: 1
  });

  return {
    async stop() {
      running = false;
      clearInterval(ticker);
      try { await cdp.send('Page.stopScreencast'); } catch { /* ignore */ }
      try { await cdp.detach(); } catch { /* ignore */ }
      if (ff.stdin.writable) ff.stdin.end();
      await done;
    }
  };
}

async function main() {
  await loadDotEnv();
  const targets = onlyId ? REELS_CATALOG.filter(r => r.id === onlyId) : REELS_CATALOG;
  if (!targets.length) throw new Error(`No reel matched --only=${onlyId}`);

  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(TMP_DIR, { recursive: true });

  const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome', headless: true });

  try {
    await waitForServer(BASE_URL);
    for (const reel of targets) {
      console.log(`\n🎬 Recording Reel: ${reel.id} ...`);
      const context = await browser.newContext({
        viewport: { width: 540, height: 960 },
        deviceScaleFactor: 2
      });
      const page = await context.newPage();
      const rawMp4 = path.join(TMP_DIR, `${reel.id}.raw.mp4`);
      const recorder = await startCdpRecorder(page, rawMp4);

      await runReelScript(page, reel);
      await recorder.stop();
      await context.close();

      const voicePath = await resolveVoiceover(reel, TMP_DIR);
      const outMp4 = path.join(OUT_DIR, `${reel.id}.mp4`);
      await renderFinalMp4(rawMp4, voicePath, outMp4);

      const durationSec = await getDurationSec(outMp4);
      const fileInfo = await stat(outMp4);
      const meta = {
        id: reel.id,
        title: reel.title,
        description: reel.description,
        firstComment: reel.firstComment,
        videoFile: `marketing/output/${reel.id}.mp4`,
        durationSec: Number(durationSec.toFixed(1)),
        sizeMB: Number((fileInfo.size / 1024 / 1024).toFixed(2)),
        renderedAt: new Date().toISOString()
      };
      await writeFile(path.join(OUT_DIR, `${reel.id}.json`), JSON.stringify(meta, null, 2) + '\n');
      console.log(`✅ Built ${meta.videoFile} (${meta.durationSec}s · ${meta.sizeMB} MB)`);
    }
  } finally {
    await browser.close();
    vite.kill();
    await rm(TMP_DIR, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch(err => {
  console.error('❌ Reel production failed:', err);
  process.exit(1);
});
