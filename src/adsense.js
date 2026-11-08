import './adsense.css';

export const adsenseConfig=Object.freeze({client:'ca-pub-3118526872076971',slot:'7904495340'});

export class AdSensePanel {
  constructor({serveAds=import.meta.env.PROD}={}) {
    this.serveAds=serveAds;
    this.requested=false;
    this.eligible=false;
    this.panel=document.getElementById('school-ad');
    this.media=matchMedia('(min-width: 1180px) and (min-height: 700px)');
    this.media.addEventListener('change',()=>this.updateLayout());
    this.updateLayout();
    // Native resize events run the renderer's size update after this layout listener.
    window.addEventListener('resize',()=>this.updateLayout());
  }

  updateLayout() {
    const eligible=this.media.matches;
    const changed=eligible!==this.eligible;
    this.eligible=eligible;
    document.body.classList.toggle('ads-layout',eligible);
    this.panel.hidden=!eligible;
    if(changed)this.onLayoutChange?.();
    if(eligible&&this.serveAds&&!this.requested)this.load();
  }

  load() {
    // One fixed ad request per page, with no refresh on scene changes or heartbeats.
    this.requested=true;
    const unit=document.createElement('ins');
    unit.className='adsbygoogle';
    unit.style.cssText='display:inline-block;width:250px;height:250px';
    unit.dataset.adClient=adsenseConfig.client;
    unit.dataset.adSlot=adsenseConfig.slot;
    // Current Google age-treatment tag: 1 = child-restricted treatment.
    unit.dataset.tagForAgeTreatment='1';
    const host=document.getElementById('ad-content');
    host.replaceChildren(unit);
    this.panel.dataset.state='loading';
    const request=()=>{
      try{
        window.adsbygoogle=window.adsbygoogle||[];
        window.adsbygoogle.push({});
        this.panel.dataset.state='requested';
      }catch{this.showUnavailable();}
    };
    let script=document.getElementById('school-adsense-script');
    if(!script){
      script=document.createElement('script');
      script.id='school-adsense-script';
      script.async=true;
      script.crossOrigin='anonymous';
      script.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseConfig.client}`;
      script.addEventListener('load',request,{once:true});
      script.addEventListener('error',()=>this.showUnavailable(),{once:true});
      document.head.append(script);
    }
  }

  showUnavailable() {
    this.panel.dataset.state='unavailable';
    const placeholder=document.createElement('div');
    placeholder.className='ad-placeholder';
    placeholder.setAttribute('aria-hidden','true');
    placeholder.textContent='Quảng cáo';
    document.getElementById('ad-content').replaceChildren(placeholder);
  }
}
