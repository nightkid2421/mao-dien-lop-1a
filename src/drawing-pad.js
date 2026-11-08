import {validateDrawing,DRAWING_WIDTH,DRAWING_HEIGHT,MAX_STROKES,MAX_POINTS} from './practice-artifact.js';
export class DrawingPad{
 constructor(root){
  this.root=root;root.innerHTML=`<label for="drawing-color">Màu nét</label> <input id="drawing-color" type="color" value="#438870"><label for="drawing-width"> Cỡ nét</label> <select id="drawing-width"><option value="3">Nhỏ</option><option value="7" selected>Vừa</option><option value="14">Lớn</option></select><canvas id="drawing-canvas" width="1000" height="600" tabindex="0" aria-label="Giấy vẽ bằng chuột hoặc bút cảm ứng"></canvas><p>Dùng chuột, ngón tay hoặc bút cảm ứng để vẽ. Em cũng có thể làm trên giấy và ghi mô tả ở dưới.</p><button id="drawing-undo" type="button">Bớt nét cuối</button><button id="drawing-clear" type="button">Xóa bản vẽ</button><span id="drawing-status" role="status"></span>`;
  this.canvas=root.querySelector('canvas');this.ctx=this.canvas.getContext('2d');this.strokes=[];this.active=null;this.pointer=null;
  this.canvas.onpointerdown=e=>{if(e.button!==0||this.pointer!==null)return;e.preventDefault();if(this.strokes.length>=MAX_STROKES||this.count()>=MAX_POINTS){this.limit();return;}this.canvas.setPointerCapture(e.pointerId);this.pointer=e.pointerId;this.active={color:root.querySelector('#drawing-color').value,width:Number(root.querySelector('#drawing-width').value),points:[this.point(e)]};this.strokes.push(this.active);this.draw();};
  this.canvas.onpointermove=e=>{if(e.pointerId!==this.pointer||!this.active)return;const point=this.point(e),last=this.active.points.at(-1);if(Math.hypot(point[0]-last[0],point[1]-last[1])<4)return;if(this.count()>=MAX_POINTS){this.limit();this.finish();return;}this.active.points.push(point);this.draw();};
  this.canvas.onpointerup=this.canvas.onpointercancel=this.canvas.onlostpointercapture=e=>{if(e.pointerId===this.pointer)this.finish();};
  root.querySelector('#drawing-undo').onclick=()=>{this.finish();this.strokes.pop();this.draw();};root.querySelector('#drawing-clear').onclick=()=>this.load(null);
 }
 point(e){const r=this.canvas.getBoundingClientRect();return [Math.max(0,Math.min(DRAWING_WIDTH,(e.clientX-r.left)/r.width*DRAWING_WIDTH)),Math.max(0,Math.min(DRAWING_HEIGHT,(e.clientY-r.top)/r.height*DRAWING_HEIGHT))].map(n=>Math.round(n*10)/10);}
 count(){return this.strokes.reduce((n,s)=>n+s.points.length,0);}
 finish(){this.active=null;this.pointer=null;}
 limit(){this.root.querySelector('#drawing-status').textContent='Đã tới giới hạn nét. Em có thể bớt nét cuối.';}
 load(value){this.finish();try{this.strokes=validateDrawing(value)?.strokes||[];}catch{this.strokes=[];}this.root.querySelector('#drawing-status').textContent='';this.draw();}
 value(){this.finish();return validateDrawing({type:'drawing',strokes:this.strokes});}
 draw(){renderDrawing(this.canvas,{type:'drawing',strokes:this.strokes});}
}
export function renderDrawing(canvas,artifact){
 const c=canvas.getContext('2d'),strokes=validateDrawing(artifact)?.strokes||[];c.fillStyle='#ffffff';c.fillRect(0,0,DRAWING_WIDTH,DRAWING_HEIGHT);c.lineJoin=c.lineCap='round';for(const s of strokes){c.strokeStyle=c.fillStyle=s.color;c.lineWidth=s.width;c.beginPath();s.points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(s.points.length===1){c.arc(...s.points[0],s.width/2,0,Math.PI*2);c.fill();}else c.stroke();}
}
