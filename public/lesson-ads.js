import { allowedLessonPaths, allowedEditorialPaths, adClient, adSlot } from './lesson-ads-config.js';

const productionHosts = new Set(['class.id.vn', 'www.class.id.vn']);
let started = false;

// Only approved public learning and editorial guide pages may load AdSense.
export function initLessonAds({ serveAds = productionHosts.has(location.hostname) } = {}) {
  if (started || !serveAds) return;
  const path = location.pathname;
  const isLesson = allowedLessonPaths.includes(path);
  const isEditorial = allowedEditorialPaths.includes(path);
  if (!isLesson && !isEditorial) return;

  if (isLesson && document.querySelectorAll('.exercises>li').length !== 10) return;

  const panels = [...document.querySelectorAll('[data-lesson-ad]')];
  const hosts = panels
    .map(panel => ({ panel, host: panel.querySelector('.lesson-ad-slot') }))
    .filter(item => item.host);
  if (!hosts.length) return;

  started = true;
  const units = hosts.map(({ panel, host }) => {
    const unit = document.createElement('ins');
    unit.className = 'adsbygoogle lesson_ad_unit';
    unit.style.display = 'block';
    unit.dataset.adClient = adClient;
    unit.dataset.adSlot = adSlot;
    unit.dataset.tagForAgeTreatment = '1';
    host.replaceChildren(unit);
    panel.dataset.adState = 'loading';
    return { panel, unit };
  });

  const sdk = document.createElement('script');
  sdk.id = 'lesson-adsense-sdk';
  sdk.async = true;
  sdk.crossOrigin = 'anonymous';
  sdk.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`;
  sdk.addEventListener('load', () => {
    for (const { panel, unit } of units) {
      if (!unit.isConnected || unit.dataset.requested) continue;
      unit.dataset.requested = 'true';
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        panel.dataset.adState = 'requested';
      } catch {
        panel.dataset.adState = 'unavailable';
      }
    }
  }, { once: true });
  sdk.addEventListener('error', () => {
    for (const { panel } of units) panel.dataset.adState = 'unavailable';
  }, { once: true });
  document.head.append(sdk);
}

initLessonAds();
