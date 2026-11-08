// User-triggered, original synthesized exercises; no microphone or external recording.
export class LessonAudio{
 constructor(onState=()=>{}){this.onState=onState;this.nodes=[];this.timer=null;this.generation=0;}
 async play(tones){
  this.stop();const generation=this.generation;
  const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)throw new Error('Thiết bị chưa hỗ trợ mẫu âm. Em có thể luyện cùng người hướng dẫn.');
  this.context??=new Audio();await this.context.resume();if(generation!==this.generation)return;
  let at=this.context.currentTime+.06;
  for(const tone of tones.slice(0,32)){
   if(!Number.isFinite(tone.midi)||tone.midi<36||tone.midi>96||!Number.isFinite(tone.duration)||tone.duration<=0||tone.duration>3)continue;
   const osc=this.context.createOscillator(),gain=this.context.createGain(),end=at+tone.duration,volume=Math.max(.005,Math.min(.12,tone.volume??.07));osc.type='sine';osc.frequency.value=440*2**((tone.midi-69)/12);gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(volume,at+.015);gain.gain.setValueAtTime(volume,Math.max(at+.015,end-.035));gain.gain.linearRampToValueAtTime(0,end);osc.connect(gain);gain.connect(this.context.destination);osc.start(at);osc.stop(end+.02);this.nodes.push({osc,gain});at=end+Math.max(.05,Math.min(1,tone.gap??.1));
  }
  this.onState(true);this.timer=setTimeout(()=>this.stop(),Math.max(0,(at-this.context.currentTime)*1000));
 }
 stop(){this.generation++;clearTimeout(this.timer);this.timer=null;for(const {osc,gain} of this.nodes){try{osc.stop();}catch{}osc.disconnect();gain.disconnect();}this.nodes=[];this.onState(false);}
 get playing(){return this.nodes.length>0;}
}
