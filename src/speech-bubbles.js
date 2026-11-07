import * as THREE from 'three';
import {SpeechTimeline} from './speech-state.js';
import './speech-bubbles.css';

export class SpeechBubbles {
  constructor({now}) {
    this.timeline = new SpeechTimeline({now});
    this.nodes = new Map();
    this.point = new THREE.Vector3();
    this.layer = document.createElement('div');
    this.layer.id = 'speech-bubbles';
    // The chat log already announces messages; avoid speaking the same text twice.
    this.layer.setAttribute('aria-hidden', 'true');
    document.body.append(this.layer);
  }

  setContext({profile, mode, enabled}) {
    this.timeline.setContext({identity:profile ? `${profile.id ?? 'guest'}:${profile.name}` : '',mode,enabled});
  }

  push(message) { this.timeline.push(message); }

  update({camera, localPlayer, localId, remotes, viewport={left:0,top:0,width:window.innerWidth,height:window.innerHeight}}) {
    camera.updateMatrixWorld();
    const active = this.timeline.active();
    for (const [id, item] of this.nodes) if (!active.has(id)) {item.node.remove();this.nodes.delete(id);}
    const {width,height}=viewport;
    this.layer.style.left=viewport.left+'px';this.layer.style.top=viewport.top+'px';
    this.layer.style.width=width+'px';this.layer.style.height=height+'px';
    const resized = width !== this.width || height !== this.height;
    this.width = width;this.height = height;
    const visible = [];
    for (const [id, entry] of active) {
      const own = id === localId;
      const remote = remotes.get(id);
      const avatar = own ? localPlayer : remote?.mesh;
      let item = this.nodes.get(id);
      if (!item || item.messageId !== entry.message.id) {
        item?.node.remove();
        const node = document.createElement('div');
        node.className = 'speech-bubble' + (own ? ' is-me' : '');
        node.dataset.senderId = id;
        node.dataset.messageId = entry.message.id;
        node.dataset.mode = entry.message.mode;
        const author = document.createElement('b');
        author.className = 'speech-author';
        author.textContent = entry.message.name;
        const text = document.createElement('span');
        text.className = 'speech-text';
        text.textContent = entry.message.text;
        node.append(author,text);
        node.style.setProperty('--speech-color', /^#[a-f0-9]{6}$/i.test(entry.message.color) ? entry.message.color : '#365f4c');
        node.hidden = true;
        this.layer.append(node);
        item = {node,messageId:entry.message.id,width:0,height:0};
        this.nodes.set(id,item);
      }
      if (!avatar?.visible || (!own && remote.mode !== this.timeline.mode)) {item.node.hidden = true;continue;}
      // Read the actual head transform so the bubble follows a walking or swinging avatar.
      const head = avatar.children[1];
      if (head) head.getWorldPosition(this.point);
      else {avatar.getWorldPosition(this.point);this.point.y += 1.42;}
      this.point.y += .85;
      this.point.project(camera);
      if (this.point.z < -1 || this.point.z > 1 || Math.abs(this.point.x) > 1 || Math.abs(this.point.y) > 1) {
        item.node.hidden = true;continue;
      }
      item.node.hidden = false;
      if (!item.width || resized) {item.width = item.node.offsetWidth;item.height = item.node.offsetHeight;}
      visible.push({...item,id,x:(this.point.x*.5+.5)*width,y:(-this.point.y*.5+.5)*height});
    }
    // Stack nearby speakers' bubbles instead of covering each other at the school gate.
    visible.sort((a,b)=>b.y-a.y || a.id.localeCompare(b.id));
    const placed = [];
    for (const item of visible) {
      const left = THREE.MathUtils.clamp(item.x-item.width/2,12,Math.max(12,width-item.width-12));
      let top = THREE.MathUtils.clamp(item.y-item.height-12,96,Math.max(96,height-item.height-12));
      for (const box of placed) {
        if (left < box.right+6 && left+item.width > box.left-6 && top < box.bottom+6 && top+item.height > box.top-6) {
          top = Math.max(96,box.top-item.height-10);
        }
      }
      item.node.style.left = `${left}px`;
      item.node.style.top = `${top}px`;
      item.node.style.setProperty('--speech-tail-x',`${THREE.MathUtils.clamp(item.x-left,16,item.width-16)}px`);
      placed.push({left,top,right:left+item.width,bottom:top+item.height});
    }
  }
}
