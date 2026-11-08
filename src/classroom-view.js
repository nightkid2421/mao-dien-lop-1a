// Fit the room between the heading, ads and lower controls without cropping any seats.
export function classroomView({width,height},withAds=false){
 if(width>=1100)return wideClassroomView({width,height},withAds);
 const margin=width<600?12:24,top=height<650?112:128,bottom=withAds?144:94;
 const candidates=[{left:margin,top,width:Math.max(180,width-margin-(withAds?343:margin)),height:Math.max(160,height-top-bottom)}];
 // Portrait tablets have more usable space below the side ad than beside it.
 if(withAds&&height-bottom>476+180)candidates.push({left:margin,top:476,width:width-margin*2,height:height-bottom-476});
 const focus=[0,1,0],tan=Math.tan(19*Math.PI/180),aspect=width/height,points=[];
 for(const x of [-9.35,9.35])for(const [y,z] of [[-.3,-8.3],[5.3,-8.3],[-.3,8.3],[1.4,8.3]])points.push([x,y,z]);
 points.push([-9.35,3.8,8.3]);
 function fit(frame){
  const horizontal=tan*aspect*frame.width/width,vertical=tan*frame.height/height;
  let distance=0;
  for(const [x,y,z] of points){const dy=y-focus[1],up=.8*dy-.6*z,depth=.6*dy+.8*z;distance=Math.max(distance,depth+Math.abs(x)/horizontal,depth+Math.abs(up)/vertical);}
  return {frame,distance:distance+.4};
 }
 const {frame,distance}=candidates.map(fit).sort((a,b)=>a.distance-b.distance)[0];
 return {frame,distance,position:[0,focus[1]+.6*distance,.8*distance],focus,offset:[width/2-(frame.left+frame.width/2),height/2-(frame.top+frame.height/2)]};
}

// Choose an angle that fills both dimensions instead of leaving wide empty side margins.
function wideClassroomView({width,height},withAds){
 const frame={left:16,top:height<650?104:112,width:width-16-(withAds?331:16),height:height-(height<650?104:112)-(withAds?128:84)};
 const tan=Math.tan(19*Math.PI/180),aspect=width/height,focus=[0,1,0],points=[];
 for(const x of [-9.35,9.35])for(const [y,z] of [[-.3,-8.3],[5.3,-8.3],[-.3,8.3],[1.4,8.3]])points.push([x,y,z]);
 points.push([-9.35,3.8,8.3]);
 let best;
 for(let step=0;step<=10;step++){
  const sine=.44+step*.02,cosine=Math.sqrt(1-sine*sine);
  const oriented=points.map(([x,y,z])=>({x,up:cosine*(y-1)-sine*z,depth:sine*(y-1)+cosine*z}));
  function project(distance){
   const xs=oriented.map(p=>p.x/(distance-p.depth)/tan/aspect*width/2),ys=oriented.map(p=>-p.up/(distance-p.depth)/tan*height/2);
   const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
   return {left,right,top,bottom,width:right-left,height:bottom-top};
  }
  let low=Math.max(...oriented.map(p=>p.depth))+1,high=200;
  for(let i=0;i<28;i++){const middle=(low+high)/2,bounds=project(middle);if(bounds.width>frame.width-8||bounds.height>frame.height-8)low=middle;else high=middle;}
  const distance=high+.02,bounds=project(distance),area=bounds.width*bounds.height;
  if(!best||area>best.area)best={area,distance,bounds,sine,cosine};
 }
 const {distance,bounds,sine,cosine}=best;
 return {frame,distance,focus,position:[0,1+sine*distance,cosine*distance],offset:[width/2+(bounds.left+bounds.right)/2-(frame.left+frame.width/2),height/2+(bounds.top+bounds.bottom)/2-(frame.top+frame.height/2)]};
}

// Frame the board and the single school banner, leaving a separate dock below.
export function studyBoardView({width,height},withAds=false){
 const left=width<600?12:24,right=withAds?331:left,top=height<650?110:118,bottom=width<600?200:180;
 const frame={left,top,width:Math.max(180,width-left-right),height:Math.max(160,height-top-bottom)};
 const scale=Math.min((frame.width-12)/8.6,(frame.height-12)/3.9),distance=height/(2*Math.tan(19*Math.PI/180)*scale);
 return {frame,distance,position:[0,2.55,-7.59+distance],focus:[0,2.55,-7.59],offset:[width/2-(frame.left+frame.width/2),height/2-(frame.top+frame.height/2)-.4*scale]};
}
