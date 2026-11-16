import {playgroundSlots, getPlaygroundSlot} from './playground-state.js';
import {isRideSlot} from './ride-motion.js';
import './playground.css';

export class PlaygroundController {
  constructor({playground, player, canInteract, walkTo, onChange, sync, toast}) {
    Object.assign(this, {playground, player, canInteract, walkTo, onChange, sync, toast});
    this.activitySlot = null;
    this.pendingSlot = null;
    this.others = [];
    this.connected = false;
    this.confirmed = false;
    this.playing = false;
    this.level = 2;
    this.activityMotion = null;
    this.panel = document.createElement('div');
    this.panel.id = 'playground-controls';
    this.panel.hidden = true;
    this.menuButton = document.createElement('button');
    this.menuButton.id = 'choose-playground';
    this.menuButton.textContent = '✿ Ghế đá & sân chơi';
    this.menuButton.style.display = 'none';
    this.menuButton.onclick = () => { if (this.canInteract()) this.dialog.showModal(); };
    this.status = document.createElement('span');
    this.status.id = 'playground-status';
    this.status.setAttribute('role', 'status');
    this.leaveButton = document.createElement('button');
    this.leaveButton.id = 'leave-playground';
    this.leaveButton.textContent = '↑ Đứng dậy';
    this.leaveButton.hidden = true;
    this.leaveButton.onclick = () => this.leave();
    this.panel.append(this.menuButton, this.status, this.leaveButton);
    this.rideActions = document.createElement('div');
    this.rideActions.className = 'ride-actions';
    this.rideActions.hidden = true;
    this.playButton = document.createElement('button');
    this.playButton.id = 'ride-toggle';
    this.playButton.type = 'button';
    this.playButton.onclick = () => this.setRide({playing:!this.playing});
    const levelLabel = document.createElement('label');
    levelLabel.className = 'ride-level';
    levelLabel.textContent = 'Mức chơi ';
    this.levelSelect = document.createElement('select');
    this.levelSelect.id = 'ride-level';
    this.levelSelect.setAttribute('aria-label','Mức chơi');
    for (const [index,text] of ['Nhẹ','Vừa','Mạnh'].entries()) {
      const option = document.createElement('option');option.value=String(index+1);option.textContent=text;this.levelSelect.append(option);
    }
    this.levelSelect.onchange = () => this.setRide({level:Number(this.levelSelect.value)});
    levelLabel.append(this.levelSelect);
    this.rideHint = document.createElement('small');
    this.rideHint.id = 'ride-hint';
    this.rideActions.append(this.playButton,levelLabel,this.rideHint);
    this.panel.append(this.rideActions);
    window.addEventListener('keydown',event=>{
      if (event.code !== 'Space' || event.repeat || !this.isRide || !this.canInteract() ||
        ['INPUT','TEXTAREA','BUTTON','SELECT'].includes(event.target.tagName) || document.querySelector('dialog[open]')) return;
      event.preventDefault();event.stopImmediatePropagation();this.setRide({playing:!this.playing});
    });
    document.body.append(this.panel);
    this.dialog = document.createElement('dialog');
    this.dialog.id = 'playground-dialog';
    const title = document.createElement('h2');
    title.textContent = 'Giờ ra chơi của em';
    const hint = document.createElement('p');
    hint.textContent = 'Chọn một chỗ trống hoặc chạm vào ghế, xích đu, bập bênh trên sân. Em sẽ tự đi tới đó.';
    this.buttons = new Map();
    this.list = document.createElement('div');
    this.list.className = 'playground-slots';
    for (const slot of playgroundSlots) {
      const button = document.createElement('button');
      button.dataset.activitySlot = slot.id;
      button.onclick = () => { this.dialog.close(); this.choose(slot.id); };
      this.buttons.set(slot.id, button);
      this.list.append(button);
    }
    const close = document.createElement('button');
    close.id = 'close-playground';
    close.textContent = 'Tiếp tục khám phá';
    close.onclick = () => this.dialog.close();
    this.dialog.append(title, hint, this.list, close);
    document.body.append(this.dialog);
    this.refresh();
  }

  get active() { return Boolean(this.activitySlot); }
  get busy() { return this.dialog.open; }
  get isRide() { return isRideSlot(this.activitySlot); }
  get motionPending() {
    return this.isRide && (!this.activityMotion || this.activityMotion.playing !== this.playing || this.activityMotion.level !== this.level);
  }
  occupied(id) { return this.others.find(other => other.mode === 'yard' && other.activitySlot === id); }

  choose(id) {
    if (!this.canInteract() || !getPlaygroundSlot(id)) return;
    const other = this.occupied(id);
    if (other) { this.toast(`${other.name} đang chơi ở đây. Em chọn chỗ khác nhé!`); return; }
    this.leave(false);
    this.pendingSlot = id;
    this.walkTo(this.playground.exitPoint(id));
    this.toast(`Đang đến ${getPlaygroundSlot(id).label.toLocaleLowerCase('vi')}…`);
    this.refresh();
  }

  arrive() {
    if (!this.pendingSlot) return;
    const id = this.pendingSlot;
    this.pendingSlot = null;
    if (this.occupied(id)) { this.toast('Chỗ này vừa có bạn ngồi. Em chọn chỗ khác nhé!'); this.refresh(); return; }
    this.activitySlot = id;
    this.confirmed = false;
    this.playing = isRideSlot(id);
    this.level = 2;
    this.activityMotion = null;
    this.playground.applyPose(this.player, id);
    this.onChange();
    this.sync();
    this.refresh();
    this.toast(`${getPlaygroundSlot(id).label}. ${this.isRide?'Đồ chơi sẽ bắt đầu chuyển động. Em có thể đổi mức chơi hoặc tạm dừng.':'Bấm Đứng dậy hoặc phím di chuyển để rời chỗ.'}`);
  }

  setRide({playing=this.playing,level=this.level}) {
    if (!this.isRide || !this.canInteract() || !this.confirmed || !this.connected || this.motionPending) return;
    this.playing = Boolean(playing);
    this.level = [1,2,3].includes(level) ? level : 2;
    this.refresh();
    this.sync();
  }

  leave(notify = true) {
    const id = this.activitySlot;
    const wasPending = this.pendingSlot;
    this.pendingSlot = null;
    this.activitySlot = null;
    this.confirmed = false;
    this.playing = false;
    this.activityMotion = null;
    if (id) {
      this.player.position.copy(this.playground.exitPoint(id));
      this.playground.resetPose(this.player);
      this.sync();
      if (notify) this.toast('Em đã đứng dậy. Cùng khám phá sân trường nhé!');
    }
    if (id || wasPending) this.onChange();
    this.refresh();
  }

  reconcile(data, sent) {
    this.connected = true;
    this.others = data.others ?? [];
    // An older heartbeat must never undo a newer local selection or a leave action.
    if (sent.activitySlot === this.activitySlot && this.activitySlot) {
      if (data.self?.activitySlot !== this.activitySlot) {
        this.leave(false);
        this.toast('Chỗ này đã có bạn khác. Em chọn một chỗ trống nhé!');
      } else {
        this.confirmed = true;
        if (!this.isRide || (sent.activityPlaying === this.playing && sent.activityLevel === this.level)) {
          this.activityMotion = data.self.activityMotion ?? null;
        }
      }
    }
    this.refresh();
  }

  refresh() {
    const slot = getPlaygroundSlot(this.activitySlot || this.pendingSlot);
    this.panel.dataset.activitySlot = this.activitySlot || '';
    this.leaveButton.hidden = !this.active && !this.pendingSlot;
    this.leaveButton.textContent = this.active ? '↑ Đứng dậy' : 'Hủy đi tới';
    this.status.hidden = !this.active && !this.pendingSlot;
    this.status.textContent = slot ? `${this.pendingSlot ? 'Đang đến · ' : ''}${slot.label}${this.active && !this.confirmed ? ' · Đang kết nối…' : this.active && !this.connected ? ' · Mất kết nối' : ''}` : '';
    this.rideActions.hidden = !this.isRide;
    if (this.isRide) {
      const swing = slot.type === 'swing';
      this.playButton.textContent = this.playing ? '⏸ Tạm dừng' : swing ? '▶ Đu tiếp' : '▶ Bập bênh tiếp';
      this.playButton.setAttribute('aria-pressed',String(this.playing));
      this.playButton.disabled = this.levelSelect.disabled = !this.confirmed || !this.connected || this.motionPending;
      this.levelSelect.value = String(this.level);
      this.panel.dataset.playing = String(this.playing);
      this.panel.dataset.motionPending = String(this.motionPending);
      const partnerPlaying = !swing && this.others.some(other=>other.mode==='yard'&&other.activitySlot?.startsWith('seesaw-')&&other.activityMotion?.playing);
      this.rideHint.textContent = this.motionPending ? 'Đang đồng bộ chuyển động…' :
        !this.playing && partnerPlaying ? 'Em đang nghỉ; bập bênh vẫn chuyển động khi bạn ở đầu kia đang chơi.' :
        this.playing ? 'Đang chơi · Phím Cách để tạm dừng · Đứng dậy để rời đồ chơi.' : 'Đã tạm dừng · Bấm tiếp tục để chơi lại.';
    } else {
      delete this.panel.dataset.playing;delete this.panel.dataset.motionPending;
    }
    for (const [id, button] of this.buttons) {
      const other = this.occupied(id);
      button.disabled = Boolean(other);
      button.textContent = `${getPlaygroundSlot(id).label} · ${other ? `${other.name} đang ngồi` : id === this.activitySlot ? 'Em đang ngồi' : 'Còn trống'}`;
    }
  }

  update(visible) {
    this.panel.hidden = !visible;
    if (!visible && this.dialog.open) this.dialog.close();
    if (this.active) this.playground.applyPose(this.player, this.activitySlot);
  }
}
