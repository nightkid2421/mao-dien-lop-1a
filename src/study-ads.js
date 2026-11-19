import { adClient, adSlot } from '../public/lesson-ads-config.js';
import './study-ads.css';

const desktop = matchMedia('(min-width: 1100px) and (min-height: 950px)');
const production = location.hostname === 'www.class.id.vn' || location.hostname === 'class.id.vn';
let panel;
let requested = false;
let sdk;

export function updateStudyAd(eligible) {
  const visible = Boolean(eligible && desktop.matches && production &&
    (!requested || panel?.isConnected));
  if (visible === document.body.classList.contains('study-ad-layout')) return false;
  document.body.classList.toggle('study-ad-layout', visible);
  if (!visible) {
    panel?.remove();
    sdk?.remove();
    return true;
  }
  requested = true;
  panel = document.createElement('aside');
  panel.id = 'study-ad';
  panel.setAttribute('aria-label', 'Quảng cáo');
  panel.innerHTML = '<div>Quảng cáo</div>';
  const unit = document.createElement('ins');
  unit.className = 'adsbygoogle';
  unit.style.cssText = 'display:block;width:728px;height:90px';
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
