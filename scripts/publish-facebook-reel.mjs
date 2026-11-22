import { readFile, writeFile, stat, access } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'marketing', 'output');
const LOG_PATH = path.join(OUT_DIR, 'publish-log.json');

// Lightweight zero-dependency .env loader (never logs or echoes secret values).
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
  } catch { /* .env optional if env vars already exported */ }
}

const args = new Map(
  process.argv.slice(2).map(arg => {
    const [k, v = 'true'] = arg.replace(/^--/, '').split('=');
    return [k, v];
  })
);

const VERIFY_ONLY = args.get('verify') === 'true';
const DRY_RUN = args.get('dry-run') === 'true';
const REEL_ID = args.get('reel') || '01-truong-hoc-3d-tren-web';
const SCHEDULE_ISO = args.get('schedule') || null; // e.g. 2026-11-23T12:00:00+07:00
const SKIP_COMMENT = args.get('no-comment') === 'true';

async function graphRequest(url, options = {}) {
  const res = await fetch(url, options);
  const text = await res.text();
  let json;
  try { json = JSON.parse(text); } catch { json = { raw: text }; }
  if (!res.ok || json.error) {
    const msg = json?.error?.message || text || `HTTP ${res.status}`;
    throw new Error(`Meta Graph API error (${res.status}): ${msg}`);
  }
  return json;
}

async function verifyToken(pageId, token, version) {
  const pageInfo = await graphRequest(
    `https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}?fields=id,name,fan_count,link&access_token=${encodeURIComponent(token)}`
  );
  console.log(`✅ Connected to Facebook Page: "${pageInfo.name}" (ID: ${pageInfo.id})`);
  if (pageInfo.link) console.log(`   Link: ${pageInfo.link}`);
  return pageInfo;
}

async function readLog() {
  try {
    return JSON.parse(await readFile(LOG_PATH, 'utf8'));
  } catch {
    return { published: [] };
  }
}

async function publishReel({ pageId, token, version, meta, videoBytes, scheduleUnix }) {
  const baseUrl = `https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}/video_reels`;

  // Step 1: Initialize upload session
  console.log('1/3 Initializing Meta Reels upload session...');
  const initForm = new URLSearchParams({
    upload_phase: 'start',
    access_token: token
  });
  const initRes = await graphRequest(baseUrl, { method: 'POST', body: initForm });
  const { video_id: videoId, upload_url: uploadUrl } = initRes;
  if (!videoId || !uploadUrl) throw new Error('Missing video_id or upload_url from Meta API');

  // Step 2: Upload MP4 binary payload
  console.log(`2/3 Uploading ${(videoBytes.length / 1024 / 1024).toFixed(2)} MB binary MP4 (video_id=${videoId})...`);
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

  // Step 3: Finish & Publish (or Schedule)
  console.log(scheduleUnix ? '3/3 Scheduling Reel on Facebook Page...' : '3/3 Publishing Reel to Facebook Page...');
  const finishForm = new URLSearchParams({
    upload_phase: 'finish',
    video_id: videoId,
    video_state: scheduleUnix ? 'SCHEDULED' : 'PUBLISHED',
    description: meta.description,
    access_token: token
  });
  if (scheduleUnix) finishForm.set('scheduled_publish_time', String(scheduleUnix));
  const finishRes = await graphRequest(baseUrl, { method: 'POST', body: finishForm });

  // Optional Step 4: Post first comment with https://www.class.id.vn (keeps main Reel caption link-free!)
  let commentId = null;
  if (!scheduleUnix && !SKIP_COMMENT && meta.firstComment) {
    try {
      await new Promise(r => setTimeout(r, 3000));
      const commentForm = new URLSearchParams({
        message: meta.firstComment,
        access_token: token
      });
      const commentRes = await graphRequest(
        `https://graph.facebook.com/${version}/${encodeURIComponent(videoId)}/comments`,
        { method: 'POST', body: commentForm }
      );
      commentId = commentRes.id || null;
      console.log(`💬 Posted first comment with class.id.vn link (comment_id=${commentId})`);
    } catch (err) {
      console.warn(`⚠️ Reel published, but auto first-comment failed (you can paste it manually): ${err.message}`);
    }
  }

  return { videoId, finishRes, commentId };
}

async function main() {
  await loadDotEnv();
  const pageId = process.env.FB_PAGE_ID?.trim();
  const token = process.env.FB_PAGE_ACCESS_TOKEN?.trim();
  const version = process.env.FB_GRAPH_VERSION?.trim() || 'v21.0';

  if (VERIFY_ONLY) {
    if (!pageId || !token) {
      console.error('❌ Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN in .env.\n   Xem hướng dẫn 5 phút tại: docs/facebook-reels-setup.md');
      process.exit(1);
    }
    await verifyToken(pageId, token, version);
    return;
  }

  const metaPath = path.join(OUT_DIR, `${REEL_ID}.json`);
  const videoPath = path.join(OUT_DIR, `${REEL_ID}.mp4`);
  try {
    await access(metaPath);
    await access(videoPath);
  } catch {
    console.error(`❌ Reel "${REEL_ID}" chưa được render. Hãy chạy: npm run reels:build -- --only=${REEL_ID}`);
    process.exit(1);
  }

  const meta = JSON.parse(await readFile(metaPath, 'utf8'));
  const fileStat = await stat(videoPath);
  let scheduleUnix = null;
  if (SCHEDULE_ISO) {
    const ms = Date.parse(SCHEDULE_ISO);
    if (Number.isNaN(ms)) throw new Error(`Invalid --schedule ISO datetime: ${SCHEDULE_ISO}`);
    scheduleUnix = Math.floor(ms / 1000);
    const diffMin = (scheduleUnix - Math.floor(Date.now() / 1000)) / 60;
    if (diffMin < 12 || diffMin > 60 * 24 * 29) {
      throw new Error('Meta Reels scheduling requires a time between 12 minutes and 29 days in the future.');
    }
  }

  if (DRY_RUN) {
    console.log('🧪 DRY RUN — payload ready for Meta Graph API:');
    console.log(JSON.stringify({
      pageId: pageId || '<FB_PAGE_ID>',
      graphVersion: version,
      reelId: meta.id,
      videoFile: meta.videoFile,
      sizeMB: Number((fileStat.size / 1024 / 1024).toFixed(2)),
      videoState: scheduleUnix ? 'SCHEDULED' : 'PUBLISHED',
      scheduledPublishTime: scheduleUnix,
      descriptionPreview: meta.description.slice(0, 140) + '...',
      firstComment: meta.firstComment
    }, null, 2));
    return;
  }

  if (!pageId || !token) {
    console.error('❌ Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN in .env.\n   Xem hướng dẫn lấy Page Access Token tại: docs/facebook-reels-setup.md');
    process.exit(1);
  }

  await verifyToken(pageId, token, version);
  const videoBytes = await readFile(videoPath);
  const result = await publishReel({ pageId, token, version, meta, videoBytes, scheduleUnix });

  const log = await readLog();
  log.published.push({
    reelId: meta.id,
    videoId: result.videoId,
    commentId: result.commentId,
    scheduled: Boolean(scheduleUnix),
    scheduledFor: SCHEDULE_ISO,
    publishedAt: new Date().toISOString()
  });
  await writeFile(LOG_PATH, JSON.stringify(log, null, 2) + '\n');
  console.log(`\n🎉 Done! Video ID: ${result.videoId}`);
}

main().catch(err => {
  console.error('❌ Publish failed:', err.message);
  process.exit(1);
});
