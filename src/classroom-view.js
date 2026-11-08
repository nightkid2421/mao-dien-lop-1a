// Fit the room between the heading, ads and lower controls without cropping any seats.
export function classroomView({width,height},withAds=false){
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
