// Only bounded pen strokes are accepted; never HTML, SVG markup or remote media.
export const DRAWING_WIDTH=1000,DRAWING_HEIGHT=600,MAX_STROKES=100,MAX_POINTS=1500;
export function validateDrawing(value){
 if(value===null||value===undefined)return null;
 if(typeof value!=='object'||Array.isArray(value)||value.type!=='drawing'||!Array.isArray(value.strokes)||value.strokes.length>MAX_STROKES)throw new Error('Bản vẽ không hợp lệ.');
 let count=0;
 const strokes=value.strokes.map(stroke=>{
  if(!stroke||typeof stroke!=='object'||!/^#[0-9a-f]{6}$/i.test(stroke.color)||!Number.isFinite(stroke.width)||stroke.width<1||stroke.width>30||!Array.isArray(stroke.points)||!stroke.points.length)throw new Error('Nét vẽ không hợp lệ.');
  count+=stroke.points.length;if(count>MAX_POINTS)throw new Error('Bản vẽ tối đa 1500 điểm nét. Em có thể bớt nét hoặc vẽ trên giấy.');
  return {color:stroke.color.toLowerCase(),width:stroke.width,points:stroke.points.map(point=>{
   if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||point[0]<0||point[0]>DRAWING_WIDTH||point[1]<0||point[1]>DRAWING_HEIGHT)throw new Error('Vị trí nét vẽ không hợp lệ.');
   return point.map(n=>Math.round(n*10)/10);
  })};
 });
 return {type:'drawing',strokes};
}
