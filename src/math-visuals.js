const NS='http://www.w3.org/2000/svg';
function element(name,attributes={},text){const node=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attributes))node.setAttribute(k,String(v));if(text!==undefined)node.textContent=text;return node;}
const colors=['#438870','#df9a54','#6d95c4','#bf7790'];
function shape(parent,type,x,y,size=52,color=colors[type%4]){
 let node;
 if(type===0)node=element('circle',{cx:x+size/2,cy:y+size/2,r:size/2,fill:color});
 else if(type===2)node=element('polygon',{points:`${x+size/2},${y} ${x+size},${y+size} ${x},${y+size}`,fill:color});
 else node=element('rect',{x,y,width:type===3?size*1.5:size,height:size,fill:color,rx:3});
 parent.append(node);return node;
}
function label(svg,text,x,y,size=16){svg.append(element('text',{x,y,'text-anchor':'middle','font-size':size,fill:'#214d41','font-family':'Arial'},text));}
function baseTen(container,n){
 const wrapper=document.createElement('div');wrapper.className='base-ten-model';
 const tens=Math.floor(n/10),units=n%10;
 for(let i=0;i<tens;i++){const rod=document.createElement('span');rod.className='ten-rod';for(let j=0;j<10;j++)rod.appendChild(document.createElement('i'));wrapper.appendChild(rod);}
 const group=document.createElement('span');group.className='counter-group';for(let i=0;i<units;i++)group.appendChild(document.createElement('i'));wrapper.appendChild(group);
 if(!n)wrapper.textContent='0';container.appendChild(wrapper);
}
function dots(container,n,removed=0){const group=document.createElement('span');group.className='counter-group';for(let i=0;i<n;i++){const dot=document.createElement('i');if(i>=n-removed)dot.className='counter-removed';group.appendChild(dot);}if(!n)group.textContent='0';container.appendChild(group);}
export function renderMathVisual(container,task){
 container.replaceChildren();delete container.dataset.visual;const visual=task.visual;
 if(!visual){
  if(!Number.isInteger(task.a)||!Number.isInteger(task.b))return;
  if(task.operation==='−'){dots(container,task.a,task.b);return;}
  dots(container,task.a);const op=document.createElement('b');op.textContent=task.operation;container.appendChild(op);dots(container,task.b);return;
 }
 const {type}=visual;container.dataset.visual=type;
 if(type==='base-ten'){baseTen(container,visual.n);return;}
 if(type==='dots'){dots(container,visual.n);return;}
 if(type==='groups'){
  for(const [name,n] of [['Nhóm A',visual.a],['Nhóm B',visual.b]]){const group=document.createElement('div');group.className='comparison-group';const nameTag=document.createElement('b');nameTag.textContent=name;group.appendChild(nameTag);dots(group,n);container.appendChild(group);}return;
 }
 if(type==='split'){if(visual.a>20||visual.b>20){baseTen(container,visual.a);const op=document.createElement('b');op.textContent='|';container.appendChild(op);baseTen(container,visual.b);return;}dots(container,visual.a);const line=document.createElement('b');line.textContent='|';container.appendChild(line);dots(container,visual.b);return;}
 if(type==='place-equation'){
  baseTen(container,visual.a);const op=document.createElement('b');op.textContent=visual.operation;container.appendChild(op);baseTen(container,visual.b);return;
 }
 const svg=element('svg',{viewBox:'0 0 360 200',role:'img','aria-label':type==='music-staff'?'Khuông nhạc khóa Sol':type==='rhythm'?'Mẫu trường độ':type==='colour-swatch'?'Mảng màu để quan sát':'Hình minh họa bài Toán'});container.appendChild(svg);
 if(type==='colour-swatch'){svg.append(element('rect',{x:85,y:30,width:190,height:140,rx:12,fill:visual.color,stroke:'#214d41'}));}
 if(type==='rhythm'){
  visual.beats.forEach((beat,i)=>{const x=180+(i-(visual.beats.length-1)/2)*80;svg.append(element('rect',{x:x-30,y:55,width:60,height:70,rx:8,fill:visual.rest?'#e8edde':'#438870'}));label(svg,visual.rest?'Nghỉ':String(beat).replace('.',',')+' phách',x,155,15);if(!visual.rest)svg.append(element('ellipse',{cx:x-4,cy:101,rx:10,ry:7,fill:beat>=2?'#fffdf2':'#214d41',stroke:'#214d41','stroke-width':2}));if(!visual.rest){svg.append(element('line',{x1:x+5,x2:x+5,y1:100,y2:71,stroke:'#214d41','stroke-width':2}));if(beat===.5)svg.append(element('path',{d:`M${x+5} 71 Q${x+26} 85 ${x+12} 94`,fill:'none',stroke:'#214d41','stroke-width':3}));if(beat===1.5||beat===3)svg.append(element('circle',{cx:x+19,cy:98,r:3,fill:'#214d41'}));}});
 }
 if(type==='music-staff'){
  for(let line=0;line<5;line++)svg.append(element('line',{x1:35,x2:330,y1:60+line*20,y2:60+line*20,stroke:'#315c4c','stroke-width':1}));
  label(svg,'Khóa Sol',50,27,14);label(svg,'𝄞',55,131,68);
  const pitchNames={60:'Đô',62:'Rê',64:'Mi',65:'Fa',67:'Sol',69:'La',71:'Si'},positions={60:160,62:150,64:140,65:130,67:120,69:110,71:100};
  visual.notes.forEach((pitch,i)=>{const x=155+i*75,y=positions[pitch];if(y===undefined)return;const color=i===visual.index?'#bd5c42':'#315c4c';if(pitch===60)svg.append(element('line',{x1:x-20,x2:x+20,y1:160,y2:160,stroke:color,'stroke-width':2}));svg.append(element('ellipse',{cx:x,cy:y,rx:12,ry:8,fill:color,transform:`rotate(-15 ${x} ${y})`}));svg.append(element('line',{x1:x+10,x2:x+10,y1:y,y2:y-42,stroke:color,'stroke-width':2}));if(visual.showLabels)label(svg,pitchNames[pitch],x,193,17);else if(i===visual.index)label(svg,'?',x,193,19);});
 }
 if(type==='column'){
  label(svg,'Đặt tính theo hàng',180,25,16);
  const a=String(visual.a),b=String(visual.b);svg.append(element('text',{x:280,y:80,'text-anchor':'end','font-family':'monospace','font-size':27,fill:'#214d41'},a));svg.append(element('text',{x:280,y:125,'text-anchor':'end','font-family':'monospace','font-size':27,fill:'#214d41'},b));label(svg,visual.operation,70,120,26);svg.append(element('line',{x1:60,x2:290,y1:140,y2:140,stroke:'#214d41','stroke-width':2}));label(svg,'?',265,177,28);
 }
 if(type==='fraction'){
  const w=300/visual.parts;for(let i=0;i<visual.parts;i++)svg.append(element('rect',{x:30+i*w,y:60,width:w,height:65,fill:i<visual.shaded?'#438870':'#fffdf2',stroke:'#214d41'}));label(svg,'Các phần bằng nhau',180,158,16);
 }
 if(['data-table','bar-chart','pictogram','pie-chart'].includes(type)){
  if(type==='pie-chart'){
   const total=visual.values.reduce((a,b)=>a+b,0);let start=-Math.PI/2;
   visual.values.forEach((value,i)=>{const angle=value/total*Math.PI*2,end=start+angle,x1=105+75*Math.cos(start),y1=100+75*Math.sin(start),x2=105+75*Math.cos(end),y2=100+75*Math.sin(end);svg.append(element('path',{d:`M105 100 L${x1} ${y1} A75 75 0 ${angle>Math.PI?1:0} 1 ${x2} ${y2} Z`,fill:colors[i],stroke:'#fff'}));label(svg,`${visual.labels[i]}: ${value}`,270,60+i*42,16);start=end;});
  }else visual.values.forEach((value,i)=>{
   label(svg,visual.labels[i],35,40+i*57,14);
   if(type==='pictogram'){for(let j=0;j<value;j++)svg.append(element('rect',{x:65+j*12,y:25+i*57,width:9,height:15,fill:colors[i]}));label(svg,'Mỗi hình = 1 quyển',180,197,12);}
   else if(type==='bar-chart')svg.append(element('rect',{x:70,y:24+i*57,width:value*12,height:24,fill:colors[i]}));
   label(svg,value,310,42+i*57,17);
  });
 }
 if(type==='shape')shape(svg,visual.shape,130,45,100);
 if(type==='shapes')visual.shapes.forEach((s,i)=>shape(svg,s,12+(i%4)*82,25+Math.floor(i/4)*86,38));
 if(type==='solid'){
  const w=visual.cube?90:160,x=(340-w)/2,y=70,h=90,d=28;
  svg.append(element('polygon',{points:`${x},${y} ${x+d},${y-d} ${x+w+d},${y-d} ${x+w},${y}`,fill:'#9bc9b1',stroke:'#315c4c'}));
  svg.append(element('polygon',{points:`${x+w},${y} ${x+w+d},${y-d} ${x+w+d},${y+h-d} ${x+w},${y+h}`,fill:'#5e9c80',stroke:'#315c4c'}));
  svg.append(element('rect',{x,y,width:w,height:h,fill:'#badbc8',stroke:'#315c4c'}));
 }
 if(type==='house'){shape(svg,2,120,8,120);shape(svg,1,120,112,120);svg.setAttribute('viewBox','0 0 360 245');}
 if(type==='position'){
  const {mode,side}=visual;
  if(mode==='middle'){shape(svg,1,40,70,55);shape(svg,1,260,70,55);shape(svg,0,152,72,48,'#c75a4a');}
  if(mode==='left-right'){shape(svg,1,145,70,60);shape(svg,0,side?55:255,77,46,'#c75a4a');}
  if(mode==='above-below'){shape(svg,1,155,76,50);shape(svg,0,160,side?8:146,40,'#c75a4a');}
  if(mode==='front-back'){svg.append(element('path',{d:'M285 155V35 M270 50L285 35L300 50',fill:'none',stroke:'#214d41','stroke-width':3}));label(svg,'Phía trước',285,20,13);shape(svg,1,140,77,50);shape(svg,0,145,side?15:145,40,'#c75a4a');}
 }
 if(type==='clock'){
  svg.append(element('circle',{cx:180,cy:100,r:88,fill:'#fffdf2',stroke:'#315c4c','stroke-width':4}));
  for(let n=1;n<=12;n++){const a=n*Math.PI/6;label(svg,n,180+70*Math.sin(a),106-70*Math.cos(a),15);}
  const minute=visual.minute||0,minuteAngle=minute*Math.PI/30;svg.append(element('line',{x1:180,y1:100,x2:180+60*Math.sin(minuteAngle),y2:100-60*Math.cos(minuteAngle),stroke:'#4e8970','stroke-width':4,'stroke-linecap':'round'}));
  const angle=(visual.hour+minute/60)*Math.PI/6;svg.append(element('line',{x1:180,y1:100,x2:180+44*Math.sin(angle),y2:100-44*Math.cos(angle),stroke:'#b45d45','stroke-width':7,'stroke-linecap':'round'}));
  svg.append(element('circle',{cx:180,cy:100,r:5,fill:'#214d41'}));
 }
 if(type==='calendar'){
  svg.append(element('rect',{x:95,y:5,width:170,height:185,rx:12,fill:'#fffdf2',stroke:'#315c4c'}));
  svg.append(element('rect',{x:95,y:5,width:170,height:38,rx:10,fill:'#4e8970'}));
  svg.append(element('text',{x:180,y:29,'text-anchor':'middle',fill:'white','font-size':17},'Tháng 11 / 2026'));
  label(svg,visual.date,180,125,68);label(svg,visual.day,180,164,21);
 }
 if(type==='ruler'){
  const x=n=>25+n*25;svg.append(element('rect',{x:15,y:110,width:325,height:66,rx:5,fill:'#f5df9c'}));
  for(let n=0;n<=visual.max;n++){svg.append(element('line',{x1:x(n),x2:x(n),y1:110,y2:128,stroke:'#214d41'}));label(svg,n,x(n),151,13);}
  svg.append(element('line',{x1:x(visual.start),x2:x(visual.end),y1:78,y2:78,stroke:'#c75a4a','stroke-width':10,'stroke-linecap':'butt'}));
  for(const n of [visual.start,visual.end])svg.append(element('line',{x1:x(n),x2:x(n),y1:66,y2:110,stroke:'#c75a4a','stroke-dasharray':'3 3'}));label(svg,'Mỗi khoảng vạch: 1 cm',180,192,14);
 }
 if(type==='lengths'){
  svg.append(element('rect',{x:30,y:55,width:visual.a*28,height:24,fill:'#c75a4a'}));svg.append(element('rect',{x:30,y:117,width:visual.b*28,height:24,fill:'#438870'}));
 }
 if(type==='units'){
  const w=300/visual.count;
  svg.append(element('line',{x1:30,x2:330,y1:60,y2:60,stroke:'#c75a4a','stroke-width':8}));
  for(let i=0;i<visual.count;i++)svg.append(element('rect',{x:30+i*w+1,y:94,width:w-2,height:20,fill:i%2?'#e7b47b':'#e9ce97',stroke:'#315c4c'}));
 }
 if(type==='hundred-chart'){
  const rows=Math.ceil(visual.max/10);svg.setAttribute('viewBox',`0 0 360 ${rows*30+12}`);svg.style.maxHeight='320px';
  for(let n=1;n<=visual.max;n++){const x=5+(n-1)%10*35,y=5+Math.floor((n-1)/10)*30;svg.append(element('rect',{x,y,width:34,height:29,fill:n===visual.hidden?'#f1d190':'#edf3e5',stroke:'#aac5b2'}));label(svg,n===visual.hidden?'?':n,x+17,y+20,13);}
 }
 if(type==='number-line'){
  svg.append(element('line',{x1:50,x2:310,y1:85,y2:85,stroke:'#315c4c','stroke-width':3}));
  for(let n=visual.start;n<=visual.end;n++){const x=50+(n-visual.start)*130;svg.append(element('line',{x1:x,x2:x,y1:75,y2:95,stroke:'#315c4c'}));label(svg,n===visual.hidden?'?':n,x,130,27);}
 }
}
