import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { selections } from './build-public-learning.mjs';
import { lessonInfo, buildCourseLesson, subjectForGrade } from '../src/curriculum/index.js';

const execFileAsync = promisify(execFile);
const ROOT = process.cwd();
const CAMPAIGN_DIR = path.join(ROOT, 'marketing', 'output', 'campaign-30d');
const LOG_PATH = path.join(ROOT, 'marketing', 'output', 'publish-log.json');

const args = new Map(
  process.argv.slice(2).map(arg => {
    const [k, v = 'true'] = arg.replace(/^--/, '').split('=');
    return [k, v];
  })
);
const DRY_RUN = args.get('dry-run') === 'true';
const BUILD_ONLY = args.get('build-only') === 'true';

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

async function fileExists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function readLog() {
  try { return JSON.parse(await readFile(LOG_PATH, 'utf8')); }
  catch { return { published: [] }; }
}

async function saveLog(log) {
  await writeFile(LOG_PATH, JSON.stringify(log, null, 2) + '\n');
}

function addDaysIso(baseDateStr, dayOffset, timeStr) {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + dayOffset));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}T${timeStr}:00+07:00`;
}

// Build 26 unique daily pairs (Days 4..29 -> 2026-11-25 through 2026-12-20, fitting Meta's 29-day Reels schedule cap!)
// Together with Days 1..3 (2026-11-22..24) already scheduled, this gives 29 consecutive days = 58 scheduled posts!
const VOICES = ['Mai Anh', 'Hải Đăng', 'Ngọc Huyền', 'Thùy Dung'];
const BROLLS = [
  path.join(ROOT, 'marketing', 'output', '01-truong-hoc-3d-tren-web.mp4'),
  path.join(ROOT, 'marketing', 'output', '02-tu-tieu-hoc-sang-thcs.mp4'),
  path.join(ROOT, 'marketing', 'output', '03-36-phieu-bai-tap-mien-phi.mp4')
];
const PHOTO_BACKDROPS = [
  'production/screenshots/primary-school-route-desktop.png',
  'production/screenshots/secondary-school-gate-desktop.png',
  'marketing/brand/fanpage-cover-clean.jpg'
];

function pickCampaignItems() {
  // Interleave grades 1..9 evenly across 26 days so parents of all grades see fresh content every few days
  const ordered = [];
  const byGrade = new Map();
  for (const s of selections) {
    if (!byGrade.has(s.grade)) byGrade.set(s.grade, []);
    byGrade.get(s.grade).push(s);
  }
  for (let round = 0; round < 4; round++) {
    for (let g = 1; g <= 9; g++) {
      const item = byGrade.get(g)?.[round];
      if (item) ordered.push(item);
    }
  }
  // Skip the first 3 already highlighted in Days 1..3 if desired, take 26 diverse lessons
  const picked = ordered.slice(0, 26);

  return picked.map((sel, idx) => {
    const dayNum = idx + 4; // Day 4 to Day 29
    const dateOffset = idx; // 0 => 2026-11-25
    const info = lessonInfo(sel.grade, sel.subject, sel.level);
    const tasks = buildCourseLesson(sel.grade, sel.subject, sel.level);
    const q1 = tasks[0];
    const q2 = tasks[1] || tasks[0];
    const subName = subjectForGrade(sel.grade, sel.subject).name;
    const isSecondary = sel.grade >= 6;
    const voice = VOICES[idx % VOICES.length];
    const broll = BROLLS[isSecondary ? 1 : idx % 2 === 0 ? 0 : 2];
    const backdrop = PHOTO_BACKDROPS[isSecondary ? 1 : idx % 3 === 0 ? 0 : 2];

    const photoId = `day${String(dayNum).padStart(2, '0')}-photo-${sel.slug}`;
    const reelId = `day${String(dayNum).padStart(2, '0')}-reel-${sel.slug}`;
    const photoSchedule = addDaysIso('2026-11-25', dateOffset, '11:45');
    const reelSchedule = addDaysIso('2026-11-25', dateOffset, '20:00');

    const optionsText = q1.options?.length
      ? `\nCác lựa chọn: ${q1.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('  |  ')}\n`
      : '';

    const photoMessage =
      `Đố vui ${subName} Lớp ${sel.grade} trưa nay cùng Trường Học 3D!\n\n` +
      `Chủ đề: ${info.title}\n` +
      `Câu hỏi: ${q1.prompt}${optionsText}\n` +
      `Bố mẹ và các bạn nhỏ bình luận đáp án bên dưới nhé! Xem trọn bộ 10 câu kèm gợi ý giải thích và đáp án miễn phí không cần đăng nhập tại:\n` +
      `class.id.vn/hoc-lieu/${sel.slug}.html\n\n` +
      `Hoặc vào lớp 3D chọn chỗ ngồi ôn bài miễn phí tại: class.id.vn\n\n` +
      `#TruongHoc3D #Lop${sel.grade} #${isSecondary ? 'THCS' : 'TieuHoc'} #HocLieuMienPhi #ClassIdVn`;

    const reelDescription =
      `Ôn nhanh ${subName} Lớp ${sel.grade}: ${info.title} ngay trong Trường Học 3D!\n\n` +
      `Thử giải nhanh câu này xem bạn mất mấy giây nhé: "${q2.prompt}"\n\n` +
      `Toàn bộ 10 câu hỏi kèm gợi ý sư phạm và đáp án chi tiết đều mở miễn phí trên trình duyệt tại: class.id.vn/hoc-lieu/${sel.slug}.html\n` +
      `Vào trường 3D học đủ 9 khối lớp: class.id.vn\n\n` +
      `#TruongHoc3D #ReelsGiaoDuc #Lop${sel.grade} #${isSecondary ? 'THCS' : 'TieuHoc'} #ClassIdVn`;

    const voiceScript =
      `Đố nhanh ${subName} lớp ${sel.grade}, chủ đề ${info.title}. ` +
      `${q2.prompt} ` +
      `Bạn đã tính ra đáp án chưa? Vào ngay trường học ba đê tại class chấm ai đi chấm vi en để làm trọn bộ mười câu hỏi, xem gợi ý cách làm và tích điểm miễn phí nhé!`;

    return {
      dayNum,
      sel,
      subName,
      isSecondary,
      title: info.title,
      q1,
      q2,
      voice,
      broll,
      backdrop,
      photoId,
      reelId,
      photoSchedule,
      reelSchedule,
      photoMessage,
      reelDescription,
      voiceScript
    };
  });
}

async function renderVisualAssets(items) {
  await mkdir(CAMPAIGN_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome', headless: true });

  // Cache backdrop base64
  const bgCache = new Map();
  for (const rel of PHOTO_BACKDROPS) {
    const buf = await readFile(path.join(ROOT, rel));
    const mime = rel.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
    bgCache.set(rel, `data:${mime};base64,${buf.toString('base64')}`);
  }

  try {
    // 1. Render 26 unique 1080x1350 (4:5) Quiz Photo Cards
    const cardPage = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    for (const item of items) {
      const outCard = path.join(CAMPAIGN_DIR, `${item.photoId}.png`);
      if (await fileExists(outCard)) continue;
      const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const optsHtml = item.q1.options?.length
        ? `<div class="opts">${item.q1.options.slice(0, 4).map((o, i) => `<div class="opt"><b>${String.fromCharCode(65 + i)}</b><span>${esc(o)}</span></div>`).join('')}</div>`
        : `<div class="hint-pill">💡 Bình luận đáp án của em bên dưới nhé!</div>`;

      await cardPage.setContent(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          width: 1080px; height: 1350px; overflow: hidden; position: relative;
          font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
          background: #0b221a; color: #fff;
        }
        .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.75) saturate(1.1); }
        .scrim {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(8,28,21,0.88) 0%, rgba(10,32,24,0.45) 36%, rgba(8,26,20,0.92) 70%, rgba(6,20,15,0.98) 100%);
        }
        .wrap {
          position: relative; z-index: 2; height: 100%;
          padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between;
        }
        .top { display: flex; justify-content: space-between; align-items: center; }
        .brand {
          display: inline-flex; align-items: center; gap: 12px;
          background: rgba(15, 42, 33, 0.88); border: 1.5px solid rgba(74, 222, 128, 0.55);
          padding: 12px 24px; border-radius: 999px; font-weight: 800; font-size: 22px; color: #86efac;
        }
        .grade {
          background: linear-gradient(135deg, #f59e0b, #eab308); color: #1c1917;
          padding: 12px 26px; border-radius: 999px; font-weight: 900; font-size: 24px;
        }
        .card {
          background: rgba(10, 30, 23, 0.88);
          border: 2px solid rgba(254, 240, 138, 0.52);
          border-radius: 34px; padding: 48px 52px;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
        }
        .eyebrow {
          color: #fef08a; font-size: 22px; font-weight: 800; letter-spacing: 1.6px;
          text-transform: uppercase; margin-bottom: 18px;
        }
        .question {
          font-size: 46px; line-height: 1.32; font-weight: 900; color: #ffffff;
          margin-bottom: 34px;
        }
        .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .opt {
          display: flex; align-items: center; gap: 16px;
          background: rgba(255,255,255,0.08); border: 1.5px solid rgba(255,255,255,0.22);
          border-radius: 18px; padding: 20px 24px; font-size: 28px; font-weight: 700;
        }
        .opt b {
          width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
          background: #22c55e; color: #052e16; display: grid; place-items: center; font-size: 24px;
        }
        .hint-pill {
          background: rgba(74, 222, 128, 0.16); border: 1.5px solid rgba(74, 222, 128, 0.45);
          color: #bbf7d0; padding: 22px 28px; border-radius: 18px; font-size: 28px; font-weight: 700; text-align: center;
        }
        .bottom {
          display: flex; justify-content: space-between; align-items: center;
          background: rgba(15, 40, 31, 0.92); border: 1.5px solid rgba(74, 222, 128, 0.4);
          border-radius: 22px; padding: 24px 32px;
        }
        .bottom-text strong { display: block; font-size: 28px; color: #fef08a; }
        .bottom-text span { font-size: 21px; color: #d1fae5; }
        .cta {
          background: linear-gradient(135deg, #22c55e, #16a34a); color: #fff;
          padding: 16px 28px; border-radius: 16px; font-size: 24px; font-weight: 900;
        }
      </style></head><body>
        <img class="bg" src="${bgCache.get(item.backdrop)}" />
        <div class="scrim"></div>
        <div class="wrap">
          <div class="top">
            <div class="brand">✦ TRƯỜNG HỌC 3D</div>
            <div class="grade">LỚP ${item.sel.grade} · ${esc(item.subName.toUpperCase())}</div>
          </div>
          <div class="card">
            <div class="eyebrow">ĐỐ VUI BÀI HỌC · ${esc(item.title)}</div>
            <div class="question">${esc(item.q1.prompt)}</div>
            ${optsHtml}
          </div>
          <div class="bottom">
            <div class="bottom-text">
              <strong>Trọn bộ 10 câu + gợi ý &amp; đáp án miễn phí</strong>
              <span>Không cần đăng nhập · Học vui từ Lớp 1 đến Lớp 9</span>
            </div>
            <div class="cta">CLASS.ID.VN ↗</div>
          </div>
        </div>
      </body></html>`);
      await cardPage.screenshot({ path: outCard });
    }
    await cardPage.close();

    // 2. Render 26 unique transparent 1080x1920 PNG overlays for evening Reels
    const ovPage = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    for (const item of items) {
      const outOv = path.join(CAMPAIGN_DIR, `${item.reelId}.overlay.png`);
      if (await fileExists(outOv)) continue;
      const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      await ovPage.setContent(`<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { width: 1080px; height: 1920px; background: transparent; overflow: hidden;
          font-family: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; }
        .safe {
          width: 100%; height: 100%; padding: 240px 88px 420px;
          display: flex; flex-direction: column; justify-content: space-between; align-items: center;
        }
        .badge {
          background: rgba(9, 28, 21, 0.92); border: 3px solid #4ade80;
          color: #86efac; padding: 16px 36px; border-radius: 999px;
          font-size: 28px; font-weight: 900; letter-spacing: 1.8px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.55);
        }
        .box {
          width: 100%; background: rgba(8, 24, 18, 0.90);
          border: 3px solid rgba(254, 240, 138, 0.72); border-radius: 36px;
          padding: 38px 42px; text-align: center;
          box-shadow: 0 24px 60px rgba(0,0,0,0.65);
        }
        .kicker { color: #fef08a; font-size: 26px; font-weight: 800; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 1px; }
        .q { color: #ffffff; font-size: 42px; line-height: 1.28; font-weight: 900; margin-bottom: 20px; }
        .cta {
          display: inline-block; background: linear-gradient(135deg, #22c55e, #16a34a);
          color: #fff; font-size: 28px; font-weight: 900; padding: 14px 32px; border-radius: 999px;
        }
      </style></head><body>
        <div class="safe">
          <div class="badge">✦ ĐỐ NHANH LỚP ${item.sel.grade} · ${esc(item.subName.toUpperCase())}</div>
          <div class="box">
            <div class="kicker">${esc(item.title)}</div>
            <div class="q">${esc(item.q2.prompt)}</div>
            <div class="cta">GIẢI MIỄN PHÍ TẠI CLASS.ID.VN ↗</div>
          </div>
        </div>
      </body></html>`);
      await ovPage.screenshot({ path: outOv, omitBackground: true });
    }
    await ovPage.close();
  } finally {
    await browser.close();
  }
  console.log(`✅ Rendered ${items.length} unique 4:5 Quiz Cards + ${items.length} transparent 9:16 Reels overlays.`);
}

async function generateAllVoices(items) {
  const jobs = items.map(item => ({
    id: item.reelId,
    voice: item.voice,
    text: item.voiceScript,
    out: path.join(CAMPAIGN_DIR, `${item.reelId}.wav`)
  }));
  const jobsPath = path.join(CAMPAIGN_DIR, 'tts-jobs.json');
  await writeFile(jobsPath, JSON.stringify(jobs, null, 2));
  const { stdout, stderr } = await execFileAsync('uv', ['run', path.join(ROOT, 'scripts', 'vieneu-batch.py'), jobsPath], {
    maxBuffer: 20 * 1024 * 1024
  });
  if (stdout.trim()) console.log(stdout.trim());
  if (stderr.trim()) console.warn(stderr.trim());
}

async function getDurationSec(filePath) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', filePath
  ]);
  return parseFloat(stdout.trim()) || 16;
}

async function muxAllReels(items) {
  const musicExpr =
    `0.05*sin(2*PI*261.63*t)*exp(-mod(t,1.5)*2.0)` +
    `+0.04*sin(2*PI*329.63*t)*exp(-mod(t+0.375,1.5)*2.2)` +
    `+0.04*sin(2*PI*392.00*t)*exp(-mod(t+0.75,1.5)*2.2)` +
    `+0.03*sin(2*PI*523.25*t)*exp(-mod(t+1.125,1.5)*2.6)`;

  let built = 0;
  for (const item of items) {
    const outMp4 = path.join(CAMPAIGN_DIR, `${item.reelId}.mp4`);
    if (await fileExists(outMp4)) continue;
    const wavPath = path.join(CAMPAIGN_DIR, `${item.reelId}.wav`);
    const ovPath = path.join(CAMPAIGN_DIR, `${item.reelId}.overlay.png`);
    const voiceDur = await getDurationSec(wavPath);
    const dur = Math.max(12, Math.min(voiceDur + 1.8, 22)).toFixed(2);
    const fadeStart = Math.max(1, Number(dur) - 1.2).toFixed(2);

    await execFileAsync('ffmpeg', [
      '-y',
      '-stream_loop', '-1', '-t', dur, '-i', item.broll,
      '-i', ovPath,
      '-i', wavPath,
      '-f', 'lavfi', '-t', dur, '-i', `aevalsrc='${musicExpr}':s=44100:c=stereo`,
      '-filter_complex',
      `[0:v]scale=1080:1920,fps=30,eq=brightness=-0.03:saturation=1.08[bgv];` +
      `[bgv][1:v]overlay=0:0:format=auto,format=yuv420p[v];` +
      `[2:a]aresample=44100,highpass=f=85,loudnorm=I=-16:TP=-1.5:LRA=11,apad=whole_dur=${dur}[vo];` +
      `[3:a]aresample=44100,lowpass=f=3600,volume=0.42,afade=t=in:d=0.5,afade=t=out:st=${fadeStart}:d=1.2[bg];` +
      `[vo][bg]amix=inputs=2:duration=shortest:normalize=0[a]`,
      '-map', '[v]', '-map', '[a]',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '21',
      '-c:a', 'aac', '-b:a', '128k', '-ar', '44100',
      '-movflags', '+faststart', '-shortest',
      outMp4
    ]);
    built++;
  }
  console.log(`✅ Muxed ${built} new Reels MP4s (${items.length} total ready in marketing/output/campaign-30d/).`);
}

async function graphRequest(url, options = {}) {
  const res = await fetch(url, options);
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = { raw: text }; }
  if (!res.ok || json.error) {
    throw new Error(`Meta API (${res.status}): ${json?.error?.message || text}`);
  }
  return json;
}

async function scheduleAllToFacebook(items) {
  const pageId = process.env.FB_PAGE_ID?.trim();
  const token = process.env.FB_PAGE_ACCESS_TOKEN?.trim();
  const version = process.env.FB_GRAPH_VERSION?.trim() || 'v21.0';
  if (!pageId || !token) throw new Error('Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN in .env');

  const log = await readLog();
  const doneIds = new Set(log.published.map(p => p.postId || p.reelId));
  let scheduledPhotos = 0;
  let scheduledReels = 0;

  for (const item of items) {
    // 1. Schedule 11:45 Photo Card
    if (!doneIds.has(item.photoId)) {
      const imgPath = path.join(CAMPAIGN_DIR, `${item.photoId}.png`);
      const bytes = await readFile(imgPath);
      const form = new FormData();
      form.append('source', new Blob([bytes], { type: 'image/png' }), `${item.photoId}.png`);
      form.append('message', item.photoMessage);
      form.append('published', 'false');
      form.append('scheduled_publish_time', String(Math.floor(Date.parse(item.photoSchedule) / 1000)));
      form.append('access_token', token);
      const res = await graphRequest(`https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}/photos`, {
        method: 'POST', body: form
      });
      log.published.push({
        type: 'photo',
        postId: item.photoId,
        fbId: res.post_id || res.id,
        scheduled: true,
        scheduledFor: item.photoSchedule,
        publishedAt: new Date().toISOString()
      });
      doneIds.add(item.photoId);
      await saveLog(log);
      scheduledPhotos++;
      console.log(`📅 [Day ${item.dayNum} 11:45] Photo scheduled: ${item.photoId} (${res.post_id || res.id})`);
      await new Promise(r => setTimeout(r, 800));
    }

    // 2. Schedule 20:00 Reel Video
    if (!doneIds.has(item.reelId)) {
      const mp4Path = path.join(CAMPAIGN_DIR, `${item.reelId}.mp4`);
      const videoBytes = await readFile(mp4Path);
      const baseUrl = `https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}/video_reels`;

      const initRes = await graphRequest(baseUrl, {
        method: 'POST',
        body: new URLSearchParams({ upload_phase: 'start', access_token: token })
      });
      const { video_id: videoId, upload_url: uploadUrl } = initRes;

      await graphRequest(uploadUrl, {
        method: 'POST',
        headers: {
          Authorization: `OAuth ${token}`,
          offset: '0',
          file_size: String(videoBytes.length),
          'Content-Type': 'application/octet-stream'
        },
        body: videoBytes
      });

      await graphRequest(baseUrl, {
        method: 'POST',
        body: new URLSearchParams({
          upload_phase: 'finish',
          video_id: videoId,
          video_state: 'SCHEDULED',
          scheduled_publish_time: String(Math.floor(Date.parse(item.reelSchedule) / 1000)),
          description: item.reelDescription,
          access_token: token
        })
      });

      log.published.push({
        type: 'reel',
        reelId: item.reelId,
        videoId,
        voice: item.voice,
        scheduled: true,
        scheduledFor: item.reelSchedule,
        publishedAt: new Date().toISOString()
      });
      doneIds.add(item.reelId);
      await saveLog(log);
      scheduledReels++;
      console.log(`🎬 [Day ${item.dayNum} 20:00] Reel scheduled: ${item.reelId} (${videoId}, voice=${item.voice})`);
      await new Promise(r => setTimeout(r, 1200));
    }
  }
  console.log(`\n🎉 Campaign complete! Newly scheduled: ${scheduledPhotos} photos + ${scheduledReels} Reels.`);
}

async function main() {
  await loadDotEnv();
  const items = pickCampaignItems();
  console.log(`📋 Prepared ${items.length}-day campaign (${items.length * 2} posts: ${items[0].photoSchedule.slice(0, 10)} → ${items.at(-1).reelSchedule.slice(0, 10)})`);

  await renderVisualAssets(items);
  await generateAllVoices(items);
  await muxAllReels(items);

  if (DRY_RUN || BUILD_ONLY) {
    console.log('🧪 Build/Dry-run finished without calling Meta Graph API.');
    return;
  }
  await scheduleAllToFacebook(items);
}

main().catch(err => {
  console.error('❌ 30-day campaign failed:', err.message);
  process.exit(1);
});
