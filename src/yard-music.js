// Original instrumental miniatures: no recordings, lyrics or third-party requests.
// Pentatonic melodies, a slow pulse and soft sine tones for the schoolyard.
export const yardSongs=[
  {title:'Nắng sân trường',bpm:82,melody:[[72,1],[76,1],[79,2],[76,1],[74,1],[72,2],[74,1],[76,1],[81,2],[79,2],[76,2],[79,1],[81,1],[79,2],[76,1],[74,1],[72,2],[76,2],[74,2],[72,4]],bass:[48,53,55,48]},
  {title:'Bước chân nhỏ',bpm:78,melody:[[74,2],[77,1],[81,1],[79,2],[77,2],[74,1],[72,1],[74,2],[77,2],[79,2],[81,2],[79,1],[77,1],[74,2],[72,2],[69,2],[72,2],[74,4]],bass:[50,55,48,50]},
  {title:'Bạn mới',bpm:86,melody:[[79,1],[76,1],[74,2],[72,2],[74,2],[76,1],[79,1],[81,2],[79,2],[76,2],[74,1],[76,1],[79,2],[76,2],[74,2],[72,2],[69,2],[72,4]],bass:[48,57,53,55]}
];
const frequency=midi=>440*2**((midi-69)/12);

export function musicTone(context,output,midi,start,duration,volume=.14) {
  const envelope=context.createGain();envelope.gain.setValueAtTime(0,start);
  envelope.gain.linearRampToValueAtTime(volume,start+.04);
  envelope.gain.exponentialRampToValueAtTime(.0001,start+duration);
  envelope.connect(output);
  const oscillators=[1,2].map((partial,index)=>{
    const oscillator=context.createOscillator(),gain=context.createGain();
    oscillator.type='sine';oscillator.frequency.value=frequency(midi)*partial;
    gain.gain.value=index===0?1:.12;
    oscillator.connect(gain);gain.connect(envelope);
    oscillator.start(start);oscillator.stop(start+duration+.05);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();};
    return oscillator;
  });
  oscillators[0].addEventListener('ended',()=>envelope.disconnect(),{once:true});
  return oscillators;
}

export class YardMusic {
  constructor({getContext}) {
    this.getContext=getContext;this.enabled=true;this.active=false;this.unlocked=false;
    this.playing=false;this.starting=false;this.revision=0;this.songIndex=0;
    this.unlock=()=>{this.unlocked=true;this.sync();};
    document.addEventListener('pointerdown',this.unlock,{capture:true});
    document.addEventListener('keydown',this.unlock,{capture:true});
    this.visibility=()=>this.sync();
    document.addEventListener('visibilitychange',this.visibility);
    this.hide=()=>this.stop();window.addEventListener('pagehide',this.hide);
    this.show=()=>this.sync();window.addEventListener('pageshow',this.show);
  }

  update({enabled,active}) {
    if(this.enabled===enabled&&this.active===active)return;
    this.enabled=enabled;this.active=active;this.sync();
  }

  sync() {
    const wanted=this.enabled&&this.active&&!document.hidden&&this.unlocked;
    if(!wanted){if(this.playing||this.starting)this.stop();return;}
    if(!this.playing&&!this.starting)void this.start();
  }

  async start() {
    this.starting=true;const revision=++this.revision;
    try{
      const context=this.getContext();await context.resume();
      if(revision!==this.revision)return;
      if(!this.enabled||!this.active||document.hidden){this.starting=false;return;}
      this.context=context;this.output=context.createGain();this.output.gain.value=.28;
      this.output.connect(context.destination);this.voices=new Set();
      this.playing=true;this.starting=false;this.nextTime=context.currentTime+.06;
      this.events=[];this.eventIndex=0;this.schedule();
      this.timer=setInterval(()=>this.schedule(),100);
    }catch{if(revision===this.revision){this.starting=false;this.unlocked=false;}}
  }

  arrange() {
    const song=yardSongs[this.songIndex],beat=60/song.bpm;
    this.currentTitle=song.title;
    const events=[];let position=0;
    for(let repeat=0;repeat<2;repeat++)for(const [note,length] of song.melody){
      events.push({offset:position*beat,note,duration:Math.min(length*beat*.85,1.8),volume:.14});
      position+=length;
    }
    for(let step=0;step<position;step+=4){
      const bass=song.bass[Math.floor(step/8)%song.bass.length];
      events.push({offset:step*beat,note:bass,duration:2.4,volume:.09});
      if(step%8===0)events.push({offset:step*beat,note:bass+7,duration:2.2,volume:.035});
    }
    this.songDuration=(position+4)*beat;
    this.events=events.sort((a,b)=>a.offset-b.offset);this.eventIndex=0;
  }

  schedule() {
    if(!this.playing)return;
    const context=this.context;
    if(!this.events.length)this.arrange();
    while(this.eventIndex<this.events.length&&this.nextTime+this.events[this.eventIndex].offset<context.currentTime+.35){
      const event=this.events[this.eventIndex++];
      const start=this.nextTime+event.offset;
      // Skip stale notes after a stalled browser rather than playing a burst.
      if(start<context.currentTime)continue;
      for(const oscillator of musicTone(context,this.output,event.note,start,event.duration,event.volume)){
        this.voices.add(oscillator);oscillator.addEventListener('ended',()=>this.voices.delete(oscillator),{once:true});
      }
    }
    if(this.eventIndex===this.events.length&&context.currentTime>=this.nextTime+this.songDuration){
      this.nextTime=Math.max(context.currentTime+.06,this.nextTime+this.songDuration);
      this.songIndex=(this.songIndex+1)%yardSongs.length;this.arrange();
    }
  }

  stop() {
    ++this.revision;this.starting=false;this.playing=false;clearInterval(this.timer);
    if(this.output){
      const output=this.output,context=this.context,voices=[...this.voices];
      output.gain.cancelScheduledValues(context.currentTime);
      output.gain.setTargetAtTime(0,context.currentTime,.015);
      for(const oscillator of voices){try{oscillator.stop(context.currentTime+.06);}catch{}}
      setTimeout(()=>output.disconnect(),100);this.voices.clear();this.output=null;
    }
  }
}
