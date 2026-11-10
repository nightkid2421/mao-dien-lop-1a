import {animateHumanDetails} from './avatar-anatomy.js';
import * as THREE from 'three';
import {normalizeAvatar,avatarKey} from './avatar-config.js';

export function estimateServerClockOffset(data,sentAt,receivedAt) {
  return Number.isFinite(data.serverReceivedAt)
    ? ((data.serverReceivedAt-sentAt)+(data.serverTime-receivedAt))/2
    : data.serverTime-(sentAt+receivedAt)/2;
}

export class MultiplayerManager {
  constructor({ yard, room, seats, createPerson, tagsContainer, playground, updatePerson }) {
    this.playground = playground;
    this.avatarMotionPreference=matchMedia('(prefers-reduced-motion: reduce)');
    this.serverTimeOffset = 0;
    this.clockSamples = [];
    this.onPresence = null;
    this.onConnectionChange = null;
    this.syncPending = false;
    this.yard = yard;
    this.room = room;
    this.seats = seats;
    this.createPerson = createPerson;
    this.updatePerson = updatePerson;
    this.tagsContainer = tagsContainer;
    this.remotePlayers = new Map();
    this.clientId = this.initClientId();
    this.chatToken = this.initChatToken();
    this.presenceWaiters = new Set();
    this.timer = null;
    this.busy = false;
    this.tempVector = new THREE.Vector3();

    window.addEventListener('pagehide', () => this.leave());
    window.addEventListener('beforeunload', () => this.leave());
  }

  initClientId() {
    try {
      let id = sessionStorage.getItem('mao-dien-client-id');
      if (!id || typeof id !== 'string' || id.length < 8) {
        id = 'client_' + Math.random().toString(36).slice(2, 11) + '_' + Date.now().toString(36);
        sessionStorage.setItem('mao-dien-client-id', id);
      }
      return id;
    } catch {
      return 'client_' + Math.random().toString(36).slice(2, 11) + '_' + Date.now().toString(36);
    }
  }

  initChatToken() {
    const key = 'mao-dien-presence-token';
    try {
      let token = sessionStorage.getItem(key);
      if (!token || !/^[a-zA-Z0-9_-]{32,100}$/.test(token)) {
        token = crypto.randomUUID();
        sessionStorage.setItem(key, token);
      }
      return token;
    } catch { return crypto.randomUUID(); }
  }

  ensurePresence(mode, name) {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.presenceWaiters.delete(ready);
        reject(new Error('Chưa kết nối được với các bạn. Em thử gửi lại nhé.'));
      }, 10000);
      const ready = (_data, sent) => {
        if (sent.mode !== mode || sent.name !== name) return;
        clearTimeout(timeout);
        this.presenceWaiters.delete(ready);
        resolve();
      };
      this.presenceWaiters.add(ready);
      void this.sync?.();
    });
  }

  start(getLocalState, intervalMs = 600) {
    this.stop();
    const tick = async () => {
      if (this.busy) { this.syncPending = true; return; }
      this.busy = true;
      try {
        const local = getLocalState();
        if (local) {
          await this.sendHeartbeat(local);
          this.wasPresent = true;
        } else if (this.wasPresent) {
          this.leave();
          this.wasPresent = false;
        }
      } catch (err) {
        // Silently recover on transient network failures
        this.onConnectionChange?.(false);
      } finally {
        this.busy = false;
        if (this.syncPending) { this.syncPending = false; void tick(); }
      }
    };

    this.sync = tick;
    void tick();
    this.timer = setInterval(tick, intervalMs);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  async sendHeartbeat(state) {
    const sentAt = Date.now();
    const payload = {
      clientId: this.clientId,
      chatToken: this.chatToken,
      chatKnownIds: this.getChatKnownIds?.(state.mode) ?? [],
      mode: state.mode || 'yard',
      x: state.x ?? 0,
      y: state.y ?? 0,
      z: state.z ?? 0,
      rot: state.rot ?? 0,
      seated: Boolean(state.seated),
      seatNumber: state.seatNumber ?? null,
      activitySlot: state.activitySlot ?? null,
      activityPlaying: state.activityPlaying ?? true,
      activityLevel: state.activityLevel ?? 2,
      name: state.name || 'Khách nhỏ',
      color: state.color || '#ed9b57',avatar:normalizeAvatar(state.avatar)
    };

    const res = await fetch('/api/presence', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-School-Client': '1'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000)
    });

    if (!res.ok) { this.onConnectionChange?.(false); return; }
    const data = await res.json();
    if (Number.isFinite(data.serverTime)) {
      const receivedAt=Date.now();
      const processing=Number.isFinite(data.serverReceivedAt)?Math.max(0,data.serverTime-data.serverReceivedAt):0;
      const sample={offset:estimateServerClockOffset(data,sentAt,receivedAt),transit:Math.max(0,receivedAt-sentAt-processing),receivedAt};
      this.clockSamples=this.clockSamples.filter(s=>s.receivedAt>=receivedAt-60000).slice(-19);
      this.clockSamples.push(sample);
      // Prefer a fast round trip so database work or a busy browser cannot shift the ride phase.
      this.serverTimeOffset=this.clockSamples.reduce((best,s)=>s.transit<best.transit?s:best,sample).offset;
    }
    if (Array.isArray(data.others)) {
      this.updateOthers(data.others);
    }
    this.onConnectionChange?.(true);
    this.onPresence?.(data, payload);
    for (const ready of this.presenceWaiters) ready(data, payload);
  }

  serverNow() { return Date.now() + this.serverTimeOffset; }

  updateOthers(others) {
    const activeIds = new Set();
    const now = performance.now();

    for (const other of others) {
      if (!other.id || other.id === this.clientId) continue;
      activeIds.add(other.id);

      let remote = this.remotePlayers.get(other.id);
      if (!remote) {
        const parent = other.mode === 'class' ? this.room : this.yard;
        const mesh = this.createPerson(parent, other.x, other.z, other.color,normalizeAvatar(other.avatar));
        mesh.rotation.y = other.rot || 0;

        const tag = document.createElement('div');
        tag.className = 'remote-tag';
        const dot = document.createElement('span');
        dot.className = 'remote-tag-dot';
        dot.style.background = other.color;
        const nameSpan = document.createElement('span');
        nameSpan.textContent = other.name || 'Bạn nhỏ';
        tag.append(dot, nameSpan);
        this.tagsContainer?.appendChild(tag);

        remote = {
          id: other.id,
          mesh,
          tag,
          dot,
          nameSpan,
          mode: other.mode,
          name: other.name,
          color: other.color,avatar:normalizeAvatar(other.avatar),
          targetPos: new THREE.Vector3(other.x, other.y, other.z),
          targetRot: other.rot || 0,
          walkTime: 0,
          seated: other.seated,
          seatNumber: other.seatNumber,
          activitySlot: other.activitySlot ?? null,
          activityMotion: other.activityMotion ?? null,
          lastSeen: now
        };
        this.remotePlayers.set(other.id, remote);
      } else {
        remote.lastSeen = now;
        remote.targetPos.set(other.x, other.y, other.z);
        remote.targetRot = other.rot || 0;
        remote.seated = other.seated;
        remote.seatNumber = other.seatNumber;
        if (remote.activitySlot && remote.activitySlot !== other.activitySlot) this.playground?.resetPose(remote.mesh);
        remote.activitySlot = other.activitySlot ?? null;
        remote.activityMotion = other.activityMotion ?? null;

        if (remote.mode !== other.mode) {
          remote.mesh.parent?.remove(remote.mesh);
          const newParent = other.mode === 'class' ? this.room : this.yard;
          newParent.add(remote.mesh);
          remote.mode = other.mode;
        }

        if (remote.color !== other.color||avatarKey(remote.avatar)!==avatarKey(other.avatar)) {
          remote.avatar=normalizeAvatar(other.avatar);
          remote.color = other.color;
          if(this.updatePerson)this.updatePerson(remote.mesh,remote.avatar,other.color);else{
          if (remote.mesh.children[0]?.material) remote.mesh.children[0].material.color.set(other.color);
          if (remote.mesh.children[7]?.material) remote.mesh.children[7].material.color.set(other.color);
          if (remote.mesh.children[8]?.material) remote.mesh.children[8].material.color.set(other.color);
          }
          if (remote.dot) remote.dot.style.background = other.color;
        }

        if (remote.name !== other.name) {
          remote.name = other.name;
          if (remote.nameSpan) remote.nameSpan.textContent = other.name;
        }
      }
    }

    for (const [id, remote] of this.remotePlayers) {
      if (!activeIds.has(id)) {
        remote.mesh.parent?.remove(remote.mesh);
        remote.tag.remove();
        this.remotePlayers.delete(id);
      }
    }
  }

  update(dt, camera, currentMode, viewport={left:0,top:0,width:window.innerWidth,height:window.innerHeight}) {
    for (const remote of this.remotePlayers.values()) {
      if (remote.mode !== currentMode) {
        remote.mesh.visible = false;
        remote.tag.style.display = 'none';
        continue;
      }

      remote.mesh.visible = true;
      animateHumanDetails(remote.mesh,performance.now()*.001,this.avatarMotionPreference.matches);

      if (remote.mode === 'yard' && remote.activitySlot && this.playground?.applyPose(remote.mesh, remote.activitySlot)) {
        // The same anchor and server-aligned animation drive every student's view.
      } else if (remote.mode === 'class' && remote.seated && remote.seatNumber && this.seats[remote.seatNumber - 1]) {
        const seat = this.seats[remote.seatNumber - 1];
        remote.mesh.position.set(seat.x, -0.15, seat.z);
        remote.mesh.rotation.y = Math.PI;

        // Sitting posture: legs resting, arms at desk
        if (remote.mesh.children[3]) remote.mesh.children[3].rotation.x = 0;
        if (remote.mesh.children[4]) remote.mesh.children[4].rotation.x = 0;
        if (remote.mesh.children[7]) remote.mesh.children[7].rotation.x = 0;
        if (remote.mesh.children[8]) remote.mesh.children[8].rotation.x = 0;
      } else {
        const dx = remote.targetPos.x - remote.mesh.position.x;
        const dz = remote.targetPos.z - remote.mesh.position.z;
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist > 0.05) {
          remote.walkTime += dt * 11;
          const lerpFactor = Math.min(1, dt * 7);
          remote.mesh.position.x += dx * lerpFactor;
          remote.mesh.position.z += dz * lerpFactor;
          remote.mesh.position.y = Math.abs(Math.sin(remote.walkTime)) * 0.04;

          // Rotation smoothing
          let diff = remote.targetRot - remote.mesh.rotation.y;
          while (diff < -Math.PI) diff += Math.PI * 2;
          while (diff > Math.PI) diff -= Math.PI * 2;
          remote.mesh.rotation.y += diff * Math.min(1, dt * 10);

          // Walk limb swinging
          if (remote.mesh.children[3]) remote.mesh.children[3].rotation.x = Math.sin(remote.walkTime) * 0.55;
          if (remote.mesh.children[4]) remote.mesh.children[4].rotation.x = -Math.sin(remote.walkTime) * 0.55;
          if (remote.mesh.children[5]) remote.mesh.children[5].position.z = 0.07 + Math.sin(remote.mesh.children[3].rotation.x) * 0.14;
          if (remote.mesh.children[6]) remote.mesh.children[6].position.z = 0.07 + Math.sin(remote.mesh.children[4].rotation.x) * 0.14;
          if (remote.mesh.children[7]) remote.mesh.children[7].rotation.x = -Math.sin(remote.walkTime) * 0.55;
          if (remote.mesh.children[8]) remote.mesh.children[8].rotation.x = Math.sin(remote.walkTime) * 0.55;
        } else {
          remote.mesh.position.y = 0;
          if (remote.mesh.children[3]) remote.mesh.children[3].rotation.x *= 0.85;
          if (remote.mesh.children[4]) remote.mesh.children[4].rotation.x *= 0.85;
          if (remote.mesh.children[5]) remote.mesh.children[5].position.z = 0.07;
          if (remote.mesh.children[6]) remote.mesh.children[6].position.z = 0.07;
          if (remote.mesh.children[7]) remote.mesh.children[7].rotation.x *= 0.85;
          if (remote.mesh.children[8]) remote.mesh.children[8].rotation.x *= 0.85;
        }
      }

      // Name tag projection
      this.tempVector.copy(remote.mesh.position).add(new THREE.Vector3(0, 2.1, 0)).project(camera);
      if (this.tempVector.z >= -1 && this.tempVector.z < 1 && Math.abs(this.tempVector.x)<=1 && Math.abs(this.tempVector.y)<=1) {
        const screenX = viewport.left+(this.tempVector.x * 0.5 + 0.5) * viewport.width;
        const screenY = viewport.top+(-this.tempVector.y * 0.5 + 0.5) * viewport.height;
        remote.tag.style.left = `${screenX}px`;
        remote.tag.style.top = `${screenY}px`;
        remote.tag.style.display = 'flex';
      } else {
        remote.tag.style.display = 'none';
      }
    }
  }

  leave() {
    if (!this.clientId) return;
    try {
      fetch('/api/presence/leave', {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          'X-School-Client': '1'
        },
        body: JSON.stringify({ clientId: this.clientId, chatToken: this.chatToken })
      }).catch(() => {});
    } catch {}
  }
}
