const liveHosts = new Set(['class.id.vn', 'www.class.id.vn']);
export const desktopRailQuery = '(min-width: 1720px) and (min-height: 820px) and (hover: hover) and (pointer: fine)';

export function classroomRailMode({ hostname, approved, slot, demo = false }) {
  if (demo && ['localhost', '127.0.0.1'].includes(hostname)) return 'demo';
  return liveHosts.has(hostname) && approved && /^\d{10}$/.test(slot ?? '') ? 'live' : 'off';
}

export function desktopRailAllowed({ desktop, mobile, fullscreen, visible, studying, blocked }) {
  return desktop && !mobile && !fullscreen && visible && studying && !blocked;
}

export function mountClassroomDesktopAds({ onLayoutChange, adClient, slot, approved, demo }) {
  const mode = classroomRailMode({ hostname: location.hostname, approved, slot, demo });
  if (mode === 'off') return () => {};

  const desktop = matchMedia(desktopRailQuery);
  const mobile = navigator.userAgentData?.mobile === true || /Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let panel, sdk, observer, attempted = false;

  function hide() {
    if (!panel) return;
    observer?.disconnect();
    sdk?.remove();
    panel.remove();
    panel = null;
    document.body.classList.remove('classroom-rail-open');
    onLayoutChange();
  }

  function show() {
    const region = document.createElement('aside');
    region.id = 'classroom-desktop-ad';
    region.setAttribute('aria-label', mode === 'demo' ? 'Mô phỏng quảng cáo' : 'Quảng cáo');
    const label = document.createElement('p');
    label.textContent = region.getAttribute('aria-label');
    const unit = document.createElement(mode === 'demo' ? 'div' : 'ins');
    unit.className = mode === 'demo' ? 'classroom-ad-demo' : 'adsbygoogle classroom-ad-unit';
    region.append(label, unit);
    panel = region;
    document.body.append(region);
    document.body.classList.add('classroom-rail-open');
    onLayoutChange();
    if (mode === 'demo') {
      unit.textContent = 'Xem trước · Không tải quảng cáo thật';
      return;
    }

    // One request per page load. A resize, leaving the board or opening a dialog
    // removes the unit without refreshing it when the learner returns.
    attempted = true;
    unit.dataset.adClient = adClient;
    unit.dataset.adSlot = slot;
    unit.dataset.tagForAgeTreatment = '1';
    sdk = document.createElement('script');
    sdk.async = true;
    sdk.crossOrigin = 'anonymous';
    sdk.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`;
    observer = new MutationObserver(() => { if (unit.dataset.adStatus === 'unfilled') hide(); });
    observer.observe(unit, { attributes: true, attributeFilter: ['data-ad-status'] });
    sdk.addEventListener('load', () => {
      if (panel !== region || !allowed()) { hide(); return; }
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
      catch { hide(); }
    }, { once: true });
    sdk.addEventListener('error', hide, { once: true });
    document.head.append(sdk);
  }

  function allowed() {
    const login = document.getElementById('login');
    return desktopRailAllowed({
      desktop: desktop.matches, mobile,
      fullscreen: Boolean(document.fullscreenElement || document.webkitFullscreenElement)
        || (screen.height > 0 && innerHeight >= screen.height - 2 && innerWidth >= screen.width - 2),
      visible: document.visibilityState === 'visible',
      studying: document.body.classList.contains('studying'),
      blocked: !login?.classList.contains('hidden') || Boolean(document.querySelector('dialog[open], #chat-panel:not([hidden])'))
    });
  }

  function sync() {
    if (attempted && !panel) return;
    if (!allowed()) hide();
    else if (!panel && !attempted) show();
  }

  window.addEventListener('resize', sync);
  window.addEventListener('pagehide', hide);
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('visibilitychange', sync);
  return sync;
}
