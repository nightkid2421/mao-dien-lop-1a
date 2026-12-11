import { existsSync } from 'node:fs';
import { defineConfig } from 'vite';

// Optional teacher assets are discovered when Vite starts or builds. Do not
// probe missing files over HTTP: the procedural teachers are already available.
const teacherModelUrls = ['female', 'male']
  .filter(gender => existsSync(new URL(`./public/models/avatars/teacher_${gender}.glb`, import.meta.url)))
  .map(gender => `/models/avatars/teacher_${gender}.glb`);

export default defineConfig({
  define: { __TEACHER_MODEL_URLS__: JSON.stringify(teacherModelUrls) },
  server: {
    host: '0.0.0.0',
    proxy: { '/api': { target: process.env.API_TARGET || 'http://127.0.0.1:3001' } }
  }
});
