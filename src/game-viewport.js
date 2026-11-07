export function gameViewport() {
  const element=document.getElementById('world');
  const rect=element.getBoundingClientRect();
  return {left:rect.left,top:rect.top,width:Math.max(1,rect.width),height:Math.max(1,rect.height)};
}

export function screenPoint(point,viewport) {
  return {x:viewport.left+(point.x*.5+.5)*viewport.width,y:viewport.top+(-point.y*.5+.5)*viewport.height};
}
