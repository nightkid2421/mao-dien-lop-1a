import './adsense.css';

export const adsenseConfig=Object.freeze({client:'ca-pub-3118526872076971',slot:'7904495340',bottomSlot:'9245322165'});

export class AdSensePanel {
  constructor({serveAds=import.meta.env.PROD}={}) {
    this.serveAds=serveAds;
    this.eligible=false;
    this.units=[
      {panel:document.getElementById('school-ad'),host:document.getElementById('ad-content'),slot:adsenseConfig.slot,width:250,height:250},
      {panel:document.getElementById('school-ad-bottom'),host:document.getElementById('ad-content-bottom'),slot:adsenseConfig.bottomSlot,width:728,height:90}
    ];
    this.media=matchMedia('(min-width: 1180px) and (min-height: 700px) and (hover: hover) and (pointer: fine)');
    this.observer=new IntersectionObserver(entries=>{
      if(this.eligible&&entries.some(entry=>entry.isIntersecting))this.load(this.units[1]);
    });
    this.observer.observe(this.units[1].panel);
    this.media.addEventListener('change',()=>this.updateLayout());
    this.updateLayout();
  }

  updateLayout() {
    const changed=this.eligible!==this.media.matches;
    this.eligible=this.media.matches;
    document.body.classList.toggle('ads-layout',this.eligible);
    for(const unit of this.units)unit.panel.hidden=!this.eligible;
    if(changed)this.onLayoutChange?.();
    if(this.eligible){
      this.load(this.units[0]);
      // Re-observe after responsive changes; never refresh an already requested unit.
      this.observer.unobserve(this.units[1].panel);
      this.observer.observe(this.units[1].panel);
    }else window.scrollTo(0,0);
  }

  sdk() {
    if(!this.sdkPromise)this.sdkPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.id='school-adsense-script';script.async=true;script.crossOrigin='anonymous';
      script.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseConfig.client}`;
      script.addEventListener('load',resolve,{once:true});
      script.addEventListener('error',reject,{once:true});
      document.head.append(script);
    });
    return this.sdkPromise;
  }

  load(unit) {
    if(!this.serveAds||!this.eligible||unit.requested)return;
    if(unit.ready){this.request(unit);return;}
    if(unit.started)return;
    unit.started=true;
    const element=document.createElement('ins');element.className='adsbygoogle';
    element.style.cssText=`display:inline-block;width:${unit.width}px;height:${unit.height}px`;
    element.dataset.adClient=adsenseConfig.client;element.dataset.adSlot=unit.slot;
    element.dataset.tagForAgeTreatment='1';
    unit.host.replaceChildren(element);unit.panel.dataset.state='loading';
    this.sdk().then(()=>{unit.ready=true;this.request(unit);}).catch(()=>this.showUnavailable(unit));
  }

  request(unit) {
    if(!this.eligible||unit.requested)return;
    unit.requested=true;
    try{
      window.adsbygoogle=window.adsbygoogle||[];
      window.adsbygoogle.push({});unit.panel.dataset.state='requested';
    }catch{this.showUnavailable(unit);}
  }

  showUnavailable(unit) {
    unit.panel.dataset.state='unavailable';
    const placeholder=document.createElement('div');placeholder.className='ad-placeholder';
    placeholder.setAttribute('aria-hidden','true');placeholder.textContent='Quảng cáo';
    unit.host.replaceChildren(placeholder);
  }
}
