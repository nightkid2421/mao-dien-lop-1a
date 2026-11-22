import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { PHOTO_POSTS_CATALOG } from '../marketing/posts-catalog.mjs';

const ROOT = process.cwd();
const LOG_PATH = path.join(ROOT, 'marketing', 'output', 'publish-log.json');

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
const POST_ID = args.get('post') || PHOTO_POSTS_CATALOG[0].id;
const SCHEDULE_ISO = args.get('schedule') || null;
const DRY_RUN = args.get('dry-run') === 'true';

async function readLog() {
  try { return JSON.parse(await readFile(LOG_PATH, 'utf8')); }
  catch { return { published: [] }; }
}

async function main() {
  await loadDotEnv();
  const pageId = process.env.FB_PAGE_ID?.trim();
  const token = process.env.FB_PAGE_ACCESS_TOKEN?.trim();
  const version = process.env.FB_GRAPH_VERSION?.trim() || 'v21.0';

  const post = PHOTO_POSTS_CATALOG.find(p => p.id === POST_ID);
  if (!post) throw new Error(`Unknown photo post id: ${POST_ID}`);

  let scheduleUnix = null;
  if (SCHEDULE_ISO) {
    const ms = Date.parse(SCHEDULE_ISO);
    if (Number.isNaN(ms)) throw new Error(`Invalid --schedule ISO: ${SCHEDULE_ISO}`);
    scheduleUnix = Math.floor(ms / 1000);
  }

  if (DRY_RUN) {
    console.log('🧪 DRY RUN Photo Post:', JSON.stringify({ postId: post.id, imageFile: post.imageFile, scheduleFor: SCHEDULE_ISO }, null, 2));
    return;
  }

  if (!pageId || !token) throw new Error('Missing FB_PAGE_ID or FB_PAGE_ACCESS_TOKEN in .env');

  const imgPath = path.join(ROOT, post.imageFile);
  const bytes = await readFile(imgPath);
  const ext = path.extname(imgPath).toLowerCase();
  const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';

  const form = new FormData();
  form.append('source', new Blob([bytes], { type: mime }), path.basename(imgPath));
  form.append('message', post.message);
  form.append('access_token', token);
  if (scheduleUnix) {
    form.append('published', 'false');
    form.append('scheduled_publish_time', String(scheduleUnix));
  }

  const res = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}/photos`, {
    method: 'POST',
    body: form
  });
  const json = await res.json();
  if (!res.ok || json.error) {
    throw new Error(`Meta Graph API error (${res.status}): ${json?.error?.message || JSON.stringify(json)}`);
  }

  const log = await readLog();
  log.published.push({
    type: 'photo',
    postId: post.id,
    fbId: json.post_id || json.id,
    scheduled: Boolean(scheduleUnix),
    scheduledFor: SCHEDULE_ISO,
    publishedAt: new Date().toISOString()
  });
  await writeFile(LOG_PATH, JSON.stringify(log, null, 2) + '\n');
  console.log(`✅ ${scheduleUnix ? 'Scheduled' : 'Published'} photo post "${post.id}" -> FB ID: ${json.post_id || json.id}${scheduleUnix ? ` (for ${SCHEDULE_ISO})` : ''}`);
}

main().catch(err => {
  console.error('❌ Photo publish failed:', err.message);
  process.exit(1);
});
