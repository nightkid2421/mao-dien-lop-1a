import { adClient, adSlot } from '../public/lesson-ads-config.js';
import './study-ads.css';

const topDesktop = matchMedia('(min-width: 1100px) and (min-height: 950px)');
const railDesktop = matchMedia('(min-width: 1280px) and (min-height: 700px)');
const production = location.hostname === 'www.class.id.vn' || location.hostname === 'class.id.vn';

let panel;
let activeMode = null;
let requestedMode = null;
let sdk;

function resolveMode(eligible) {
  if (!eligible || !production) return null;
  if (topDesktop.matches) return 'top';
  if (railDesktop.matches) return 'rail';
  return null;
}

export function updateStudyAd(eligible) {
  const nextMode = resolveMode(eligible);
  // Once an ad unit is removed/closed in a session, avoid re-requesting duplicate slots.
  const mode = nextMode && (!requestedMode || (panel?.isConnected && requestedMode === nextMode))
    ? nextMode
    : null;

  if (mode === activeMode) return false;
  activeMode = mode;

  document.body.classList.toggle('study-ad-layout', mode !== null);
  document.body.classList.toggle('study-ad-top', mode === 'top');
  document.body.classList.toggle('study-ad-rail', mode === 'rail');

  if (!mode) {
    panel?.remove();
    sdk?.remove();
    return true;
  }

  requestedMode = mode;
  panel = document.createElement('aside');
  panel.id = 'study-ad';
  panel.dataset.layout = mode;
  panel.setAttribute('aria-label', 'Quảng cáo');
  panel.innerHTML = '<div class="study-ad-label">Quảng cáo</div>';

  const unit = document.createElement('ins');
  unit.className = 'adsbygoogle';
  unit.style.cssText = mode === 'top'
    ? 'display:block;width:728px;height:90px'
    : 'display:block;width:300px;height:250px';
  unit.dataset.adClient = adClient;
  unit.dataset.adSlot = adSlot;
  unit.dataset.tagForAgeTreatment = '1';
  panel.append(unit);
  document.body.prepend(panel);

  sdk = document.createElement('script');
  sdk.async = true;
  sdk.crossOrigin = 'anonymous';
  sdk.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`;
  sdk.addEventListener('load', () => {
    if (!unit.isConnected) return;
    try { (window.adsbygoogle ||= []).push({}); } catch { /* The lesson remains usable. */ }
  }, { once: true });
  document.head.append(sdk);
  return true;
}
