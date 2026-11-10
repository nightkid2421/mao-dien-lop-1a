import {allowedLessonPaths,adClient,adSlot} from './lesson-ads-config.js';

const productionHosts=new Set(['class.id.vn','www.class.id.vn']);
let started=false;

// This module is only included by full, public lesson pages. The exact URL
// allowlist is a second guard against accidentally adding ads to a shell page.
export function initLessonAds({serveAds=productionHosts.has(location.hostname)}={}){
  if(started||!serveAds||!allowedLessonPaths.includes(location.pathname))return;
  const panel=document.querySelector('[data-lesson-ad]');
  const host=panel?.querySelector('.lesson-ad-slot');
  if(!host||document.querySelectorAll('.exercises>li').length!==10)return;
  started=true;
  const unit=document.createElement('ins');
  unit.className='adsbygoogle lesson_ad_unit';
  unit.style.display='block';
  unit.dataset.adClient=adClient;unit.dataset.adSlot=adSlot;
  unit.dataset.tagForAgeTreatment='1';
  host.replaceChildren(unit);
  const sdk=document.createElement('script');
  sdk.id='lesson-adsense-sdk';sdk.async=true;sdk.crossOrigin='anonymous';
  sdk.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`;
  sdk.addEventListener('load',()=>{
    if(!unit.isConnected||unit.dataset.requested)return;
    unit.dataset.requested='true';
    try{(window.adsbygoogle=window.adsbygoogle||[]).push({});panel.dataset.adState='requested';}
    catch{panel.dataset.adState='unavailable';}
  },{once:true});
  sdk.addEventListener('error',()=>{panel.dataset.adState='unavailable';},{once:true});
  document.head.append(sdk);
}

initLessonAds();
