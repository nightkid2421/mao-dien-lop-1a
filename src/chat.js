import './chat.css';

const roomName = mode => mode === 'class' ? 'Lớp học 1A' : 'Sân trường';
const roomState = () => ({messages: new Map(), initialized: false, unread: 0, draft: ''});
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export class StudentChat {
  constructor({multiplayer, onFocus, onMessage}) {
    this.multiplayer = multiplayer;
    this.onFocus = onFocus;
    this.onMessage = onMessage;
    this.rooms = {yard: roomState(), class: roomState()};
    this.mode = 'yard';
    this.enabled = false;
    this.open = false;
    this.connected = false;
    this.busy = false;
    this.profile = null;
    this.nodes = new Map();
    this.root = element('section', 'student-chat');
    this.root.id = 'student-chat';
    this.root.hidden = true;
    this.toggle = element('button', 'chat-toggle', '☏ Trò chuyện');
    this.toggle.id = 'chat-toggle';
    this.toggle.type = 'button';
    this.toggle.setAttribute('aria-controls', 'chat-panel');
    this.toggle.onclick = () => this.setOpen(!this.open);
    this.panel = element('div', 'chat-panel');
    this.panel.id = 'chat-panel';
    this.panel.hidden = true;
    const header = element('div', 'chat-header');
    const headings = element('div');
    this.heading = element('h2');
    this.heading.id = 'chat-heading';
    this.connection = element('span', 'chat-connection', 'Đang kết nối…');
    this.connection.id = 'chat-connection';
    headings.append(this.heading, this.connection);
    const close = element('button', 'chat-close', '×');
    close.id = 'chat-close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Thu gọn trò chuyện');
    close.onclick = () => this.setOpen(false);
    header.append(headings, close);
    this.panel.setAttribute('role', 'region');
    this.panel.setAttribute('aria-labelledby', 'chat-heading');
    this.log = element('div', 'chat-messages');
    this.log.id = 'chat-messages';
    this.log.setAttribute('role', 'log');
    this.log.setAttribute('aria-live', 'polite');
    this.log.setAttribute('aria-relevant', 'additions');
    this.empty = element('p', 'chat-empty', 'Hãy gửi lời chào đầu tiên cho các bạn!');
    this.form = element('form', 'chat-form');
    this.form.id = 'chat-form';
    const label = element('label', 'chat-input-label', 'Lời nhắn của em');
    label.htmlFor = 'chat-input';
    this.input = element('input');
    this.input.id = 'chat-input';
    this.input.type = 'text';
    this.input.maxLength = 200;
    this.input.autocomplete = 'off';
    this.input.placeholder = 'Nhắn với các bạn ở đây…';
    this.input.setAttribute('enterkeyhint', 'send');
    this.sendButton = element('button', 'chat-send', 'Gửi ↗');
    this.sendButton.id = 'chat-send';
    this.sendButton.type = 'submit';
    const row = element('div', 'chat-compose');
    row.append(this.input, this.sendButton);
    this.counter = element('small', 'chat-counter', '0 / 200');
    this.error = element('p', 'chat-error');
    this.error.id = 'chat-error';
    this.error.setAttribute('role', 'alert');
    this.form.append(label, row, this.counter, this.error);
    this.panel.append(header, this.log, this.empty, this.form);
    this.root.append(this.panel, this.toggle);
    document.body.append(this.root);
    this.input.addEventListener('input', () => {
      this.rooms[this.mode].draft = this.input.value;
      this.error.textContent = '';
      this.refreshComposer();
    });
    this.input.addEventListener('compositionstart', () => {this.composing = true;});
    this.input.addEventListener('compositionend', () => {this.composing = false;});
    this.form.onsubmit = event => {event.preventDefault();if (!this.composing) void this.send();};
    this.panel.addEventListener('focusin', () => this.onFocus?.());
    // Typing or navigating chat must never move the avatar or trigger a classroom action.
    this.root.addEventListener('keydown', event => {
      event.stopPropagation();
      if (event.key === 'Escape') {event.preventDefault();this.setOpen(false);this.toggle.focus();}
    });
    this.root.addEventListener('keyup', event => event.stopPropagation());
    window.addEventListener('keydown', event => {
      if (!this.enabled || event.key !== 'Enter' || event.isComposing ||
        ['INPUT', 'TEXTAREA', 'BUTTON'].includes(event.target.tagName) || document.querySelector('dialog[open]')) return;
      event.preventDefault();event.stopImmediatePropagation();this.setOpen(true);
    });
    this.refreshHeader();
    this.refreshComposer();
  }

  setOpen(open) {
    this.open = Boolean(open && this.enabled);
    this.panel.hidden = !this.open;
    if (this.open) {
      this.rooms[this.mode].unread = 0;
      this.onFocus?.();
      this.input.focus();
      this.log.scrollTop = this.log.scrollHeight;
    } else if (this.panel.contains(document.activeElement)) document.activeElement.blur();
    this.refreshHeader();
  }

  update({profile, mode, enabled}) {
    const identity = profile ? `${profile.id ?? 'guest'}:${profile.name}` : '';
    if (identity !== this.identity) {
      this.identity = identity;
      this.rooms = {yard: roomState(), class: roomState()};
      this.input.value = '';
      this.error.textContent = '';
      this.pending = null;
      this.renderMessages(true);
    }
    this.profile = profile;
    if (mode !== this.mode) {
      this.rooms[this.mode].draft = this.input.value;
      this.mode = mode;
      this.input.value = this.rooms[mode].draft;
      this.error.textContent = '';
      if (this.open) this.rooms[mode].unread = 0;
      this.renderMessages(true);
      this.refreshHeader();
      this.refreshComposer();
      if (enabled) void this.multiplayer.sync?.();
    }
    if (Boolean(enabled) !== this.enabled) {
      this.enabled = Boolean(enabled);
      this.root.hidden = !this.enabled;
      if (!this.enabled) this.setOpen(false);
      this.refreshComposer();
    }
  }

  setConnection(connected) {
    this.connected = connected;
    this.refreshHeader();
  }

  knownIds(mode) { return [...(this.rooms[mode]?.messages.keys() ?? [])]; }

  receive(data, sent) {
    const snapshot = data.chat;
    if (!this.enabled || !snapshot || !this.rooms[snapshot.mode]) return;
    const state = this.rooms[snapshot.mode];
    for (const message of snapshot.messages ?? []) {
      if (!state.messages.has(message.id) && state.initialized) this.onMessage?.(message);
      if (!state.messages.has(message.id) && state.initialized && message.senderId !== this.multiplayer.clientId &&
        snapshot.mode === this.mode && !this.open) state.unread++;
      state.messages.set(message.id, message);
    }
    state.initialized = true;
    this.trimRoom(snapshot.mode);
    if (snapshot.mode === this.mode) {
      this.people = 1 + (data.others ?? []).filter(p => p.mode === this.mode).length;
      this.renderMessages();
      this.refreshHeader();
    }
  }

  trimRoom(mode) {
    const state = this.rooms[mode];
    const messages = [...state.messages.values()].filter(m => m.createdAt >= this.multiplayer.serverNow() - 3600000)
      .sort((a,b) => BigInt(a.id) < BigInt(b.id) ? -1 : BigInt(a.id) > BigInt(b.id) ? 1 : 0).slice(-40);
    state.messages = new Map(messages.map(m => [m.id, m]));
  }

  renderMessages(reset = false) {
    const state = this.rooms[this.mode];
    const nearBottom = this.log.scrollHeight - this.log.scrollTop - this.log.clientHeight < 60;
    if (reset) {this.log.replaceChildren();this.nodes.clear();}
    for (const [id,node] of this.nodes) if (!state.messages.has(id)) {node.remove();this.nodes.delete(id);}
    let changed = false;
    for (const message of state.messages.values()) {
      if (this.nodes.has(message.id)) continue;
      const item = element('article', 'chat-message');
      item.dataset.messageId = message.id;
      item.classList.toggle('is-me', message.senderId === this.multiplayer.clientId);
      const author = element('b', 'chat-author', message.name + (message.senderId === this.multiplayer.clientId ? ' (em)' : ''));
      author.style.setProperty('--chat-color', /^#[a-f0-9]{6}$/i.test(message.color) ? message.color : '#365f4c');
      const text = element('p', 'chat-text', message.text);
      const time = element('time', 'chat-time', new Date(message.createdAt).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}));
      time.dateTime = new Date(message.createdAt).toISOString();
      item.append(author,text,time);
      this.nodes.set(message.id,item);
      this.log.append(item);
      changed = true;
    }
    // A delayed send response may insert an older message: keep the same nodes in ID order.
    let previous = null;
    for (const id of state.messages.keys()) {
      const node = this.nodes.get(id);
      if (node.previousElementSibling !== previous) this.log.insertBefore(node, previous ? previous.nextElementSibling : this.log.firstChild);
      previous = node;
    }
    this.empty.hidden = state.messages.size > 0;
    if (changed && (nearBottom || reset)) this.log.scrollTop = this.log.scrollHeight;
  }

  refreshHeader() {
    this.heading.textContent = 'Trò chuyện · ' + roomName(this.mode);
    this.connection.textContent = this.connected ? `${this.people ?? 1} bạn đang ở đây` : 'Đang kết nối lại…';
    const unread = this.rooms[this.mode].unread;
    this.toggle.textContent = `☏ Trò chuyện${unread ? ` (${unread > 99 ? '99+' : unread})` : ''}`;
    this.toggle.dataset.unread = String(unread);
    this.toggle.setAttribute('aria-expanded', String(this.open));
  }

  refreshComposer() {
    this.counter.textContent = `${this.input.value.length} / 200`;
    this.sendButton.disabled = !this.enabled || this.busy || !this.input.value.trim();
    this.sendButton.textContent = this.busy ? 'Đang gửi…' : 'Gửi ↗';
  }

  async send() {
    const raw = this.input.value;
    if (!this.enabled || this.busy || !raw.trim()) return;
    const mode = this.mode, identity = this.identity;
    if (this.pending?.mode !== mode || this.pending?.text !== raw) this.pending = {mode, text: raw, requestId: crypto.randomUUID()};
    const request = this.pending;
    this.busy = true;this.error.textContent = '';this.refreshComposer();
    try {
      await this.multiplayer.ensurePresence(mode, this.profile.name);
      if (identity !== this.identity || mode !== this.mode) throw new Error('Em đã đổi khu vực. Lời nhắn vẫn được giữ ở khu vực trước.');
      const response = await fetch('/api/chat', {
        method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-School-Client':'1'},
        body:JSON.stringify({...request,clientId:this.multiplayer.clientId,chatToken:this.multiplayer.chatToken}),
        signal:AbortSignal.timeout(8000)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Chưa gửi được lời nhắn. Em thử lại nhé.');
      if (identity !== this.identity) return;
      const state = this.rooms[mode];
      if (!state.messages.has(data.message.id)) this.onMessage?.(data.message);
      state.messages.set(data.message.id,data.message);
      this.trimRoom(mode);
      if (state.draft === raw) state.draft = '';
      if (mode === this.mode) {
        if (this.input.value === raw) this.input.value = '';
        this.renderMessages();
        this.log.scrollTop = this.log.scrollHeight;
      }
      this.pending = null;
    } catch (error) {
      if (identity === this.identity) this.error.textContent = error.name === 'TypeError' || error.name === 'TimeoutError'
        ? 'Chưa gửi được lời nhắn. Nội dung vẫn được giữ, em thử lại nhé.' : error.message;
    } finally {this.busy = false;this.refreshComposer();}
  }
}
