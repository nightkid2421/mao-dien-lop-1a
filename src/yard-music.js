import './yard-music.css';

// Public official uploads, verified using YouTube oEmbed on 2026-11-08.
export const yardSongs=Object.freeze([
  {id:'BwN3NiZt-PU',title:'Bống Bống Bang Bang',artist:'365',channel:'Ngo Thanh Van Official'},
  {id:'9AF-Zs-opjI',title:'Trạng Tí',artist:'365',channel:'Ngo Thanh Van Official'},
  {id:'EY2xzvjtKts',title:'Bắc Kim Thang',artist:'Bé MinChu',channel:'Kênh Thiếu Nhi - BHMEDIA'}
]);
let apiPromise;
function youtubeAPI() {
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(apiPromise)return apiPromise;
  apiPromise=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
    const previous=window.onYouTubeIframeAPIReady;
    const timeout=setTimeout(()=>fail(),15000);
    function fail(){clearTimeout(timeout);script.remove();apiPromise=null;reject(new Error('youtube-unavailable'));}
    window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);previous?.();resolve(window.YT);};
    script.addEventListener('error',fail,{once:true});document.head.append(script);
  });
  return apiPromise;
}

export class YardMusic {
  constructor({onFocus=()=>{},onEnable=()=>{},autoPlay=true}={}) {
    this.autoPlay=autoPlay;this.session=null;this.autoPending=false;
    this.onEnable=onEnable;this.enabled=true;this.active=false;this.opened=true;this.visible=false;
    this.intent=false;this.playing=false;this.loading=false;this.ready=false;this.failed=false;this.blocked=false;this.generation=0;
    this.songIndex=0;this.position=0;
    this.root=document.createElement('section');this.root.id='yard-music';this.root.className='yard-music';
    this.root.setAttribute('aria-label','Nhạc sân trường');this.root.hidden=true;
    this.root.innerHTML=`<button type="button" id="music-open" aria-expanded="false" aria-controls="music-panel">♫ Nhạc sân trường</button>
      <div id="music-panel" hidden>
        <div class="music-heading"><h2>Nhạc sân trường</h2><button type="button" id="music-close" aria-label="Thu gọn nhạc sân trường">−</button></div>
        <div id="music-video" hidden></div>
        <div class="music-options"><label for="music-song">Chọn bài hát</label><select id="music-song"></select>
          <div class="music-actions"><button type="button" id="music-play">▶ Phát nhạc</button><button type="button" id="music-next">Bài tiếp →</button></div>
          <p id="music-status" role="status" aria-live="polite">Chọn Phát nhạc để nghe trên YouTube.</p>
          <a id="music-source" target="_blank" rel="noopener noreferrer"></a>
        </div>
      </div>`;
    document.body.append(this.root);
    const find=id=>this.root.querySelector('#'+id);
    this.launcher=find('music-open');this.panel=find('music-panel');this.frame=find('music-video');
    this.select=find('music-song');this.playButton=find('music-play');this.status=find('music-status');this.source=find('music-source');
    yardSongs.forEach((song,index)=>{const option=document.createElement('option');option.value=index;option.textContent=`${song.title} · ${song.artist}`;this.select.append(option);});
    this.renderSong();
    this.launcher.onclick=()=>{this.opened=true;this.render();this.sync();};
    find('music-close').onclick=()=>{this.autoPending=false;this.opened=false;this.intent=false;this.teardown();this.render();this.launcher.focus();};
    this.playButton.onclick=()=>{
      if(this.playing){this.pause();}
      else{this.autoPending=false;if(this.failed)this.teardown();this.blocked=false;this.intent=true;this.failed=false;this.onEnable();this.render();this.sync();}
    };
    find('music-next').onclick=()=>this.choose((this.songIndex+1)%yardSongs.length);
    this.select.onchange=()=>this.choose(Number(this.select.value));
    this.root.addEventListener('pointerdown',onFocus);
    this.root.addEventListener('focusin',onFocus);
    this.root.addEventListener('keydown',event=>{event.stopPropagation();if(event.key==='Escape'){find('music-close').click();}});
    this.observer=new IntersectionObserver(entries=>{this.visible=entries[0].intersectionRatio>.5;this.sync();},{threshold:[0,.5,.51,1]});
    this.observer.observe(this.frame);
    document.addEventListener('visibilitychange',()=>this.sync());
    window.addEventListener('pagehide',()=>this.teardown());
    window.addEventListener('pageshow',()=>this.sync());
  }

  update({enabled,active,session=null}) {
    const changedSession=session!==this.session;
    if(changedSession){
      this.teardown();this.session=session;this.opened = !matchMedia('(max-width: 800px)').matches;
      this.autoPending = this.opened && this.autoPlay && !!session;
      this.intent=false;this.failed=false;this.songIndex=0;this.position=0;
      this.renderSong();
    }
    if(!changedSession&&this.enabled===enabled&&this.active===active)return;
    this.enabled=enabled;this.active=active;
    if(this.autoPending&&enabled&&active){
      this.autoPending=false;this.intent=true;this.opened=true;
    }
    this.render();this.sync();
  }

  allowed() {return this.enabled&&this.active&&this.opened&&this.intent&&this.visible&&!document.hidden;}

  render() {
    this.root.hidden=!this.active;this.panel.hidden=!this.opened;this.launcher.hidden=this.opened;
    this.launcher.setAttribute('aria-expanded',String(this.opened));
    const wasHidden=this.frame.hidden;
    this.frame.hidden=!this.opened||!this.enabled||!this.intent;
    if(this.frame.hidden)this.visible=false;
    else if(wasHidden&&this.observer){this.observer.unobserve(this.frame);this.observer.observe(this.frame);}
  }

  renderSong() {
    const song=yardSongs[this.songIndex];this.select.value=String(this.songIndex);
    this.source.href=`https://www.youtube.com/watch?v=${song.id}`;
    this.source.textContent=`YouTube · ${song.channel}`;
  }

  choose(index) {
    this.autoPending=false;
    const reuse=this.ready&&this.allowed();
    if(!reuse)this.teardown();
    this.songIndex=index;this.position=0;this.intent=true;this.failed=false;this.blocked=false;this.renderSong();this.onEnable();this.render();
    if(reuse&&this.allowed()){
      this.status.textContent='Đang mở bài hát…';
      this.player.loadVideoById({videoId:yardSongs[index].id,startSeconds:0});
    }else{this.sync();}
  }

  pause() {
    this.autoPending=false;this.intent=false;this.teardown();this.render();this.status.textContent='Đã tạm dừng.';
  }

  sync() {
    if(!this.allowed()){
      if(this.player||this.loading)this.teardown();
      if(!this.enabled)this.status.textContent='Âm thanh đang tắt. Chọn Phát nhạc để bật lại.';
      return;
    }
    if(this.failed||this.blocked)return;
    if(!this.player&&!this.loading)void this.create();
    else if(this.ready&&this.intent&&!this.playing)this.player.playVideo();
  }

  async create() {
    this.loading=true;const generation=++this.generation;
    this.status.textContent='Đang mở YouTube…';
    try{
      const YT=await youtubeAPI();
      if(generation!==this.generation)return;
      if(!this.allowed()){this.loading=false;return;}
      const host=document.createElement('div');this.frame.replaceChildren(host);
      this.player=new YT.Player(host,{
        host:'https://www.youtube-nocookie.com',width:'100%',height:200,
        videoId:yardSongs[this.songIndex].id,
        playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,origin:location.origin,start:Math.floor(this.position)},
        events:{
          onReady:event=>{
            if(generation!==this.generation)return;
            this.loading=false;this.ready=true;
            event.target.getIframe().title=`YouTube: ${yardSongs[this.songIndex].title}`;
            event.target.getIframe().setAttribute('referrerpolicy','strict-origin-when-cross-origin');
            event.target.setVolume(25);
            this.status.textContent='Nhấn ▶ nếu trình duyệt chưa cho phát nhạc.';
            if(this.allowed()&&this.intent)event.target.playVideo();
          },
          onStateChange:event=>{
            if(generation!==this.generation)return;
            if(event.data===1){
              this.blocked=false;
              if(!this.allowed()){this.teardown();return;}
              this.playing=true;this.intent=true;this.playButton.textContent='Ⅱ Tạm dừng';
              this.status.textContent=`Đang phát: ${yardSongs[this.songIndex].title}`;
            }else if(event.data===2){
              this.pause();
            }else if(event.data===0){
              this.playing=false;
              if(this.allowed()&&this.intent)this.choose((this.songIndex+1)%yardSongs.length);
            }
          },
          onAutoplayBlocked:()=>{if(generation===this.generation){this.playing=false;this.blocked=true;this.playButton.textContent='▶ Phát nhạc';this.status.textContent='Nhấn ▶ trên video hoặc Phát nhạc để bắt đầu.';}},
          onError:()=>{if(generation===this.generation){this.failed=true;this.playing=false;this.playButton.textContent='↻ Thử lại';this.status.textContent='Video chưa phát được. Em chọn bài khác hoặc mở liên kết YouTube bên dưới nhé.';}}
        }
      });
    }catch{
      if(generation!==this.generation)return;
      this.loading=false;this.failed=true;this.status.textContent='Chưa kết nối được YouTube. Chọn Phát nhạc để thử lại.';
    }
  }

  teardown() {
    ++this.generation;
    if(this.ready&&!this.failed){try{this.position=this.player.getCurrentTime()||0;}catch{}}
    try{this.player?.destroy();}catch{}
    this.player=null;this.blocked=false;this.frame.replaceChildren();this.ready=false;this.loading=false;this.playing=false;
    this.playButton.textContent='▶ Phát nhạc';
  }
}
