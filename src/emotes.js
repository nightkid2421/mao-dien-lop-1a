import './emotes.css';

export const EMOTE_ACTIONS = [
  { id: 'wave', icon: '👋', label: 'Vẫy tay', text: 'Xin chào bạn! 👋', toast: 'Em vẫy tay chào bạn!' },
  { id: 'bow', icon: '🙇', label: 'Chào cô', text: 'Em chào cô ạ! 🙇', toast: 'Em khoanh tay lễ phép chào cô!' },
  { id: 'clap', icon: '👏', label: 'Hoan hô', text: 'Hoan hô bạn, cố lên nhé! 👏', toast: 'Em vỗ tay hoan hô bạn!' },
  { id: 'flower', icon: '🌸', label: 'Tặng hoa', text: 'Tặng bạn Bông hoa điểm 10! 🌸', toast: 'Em tặng bạn một bông hoa điểm 10!' }
];

export class EmoteManager {
  constructor({ onEmote = () => {} } = {}) {
    this.onEmote = onEmote;
    this.root = document.createElement('div');
    this.root.id = 'emote-bar';
    this.root.setAttribute('role', 'toolbar');
    this.root.setAttribute('aria-label', 'Biểu cảm học sinh');

    for (const act of EMOTE_ACTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emote-btn';
      btn.innerHTML = `<span>${act.icon}</span><b class="emote-label-text">${act.label}</b>`;
      btn.title = act.label;
      btn.onclick = () => {
        this.trigger(act);
      };
      this.root.appendChild(btn);
    }
    this.root.style.display = 'none';
    document.body.appendChild(this.root);
  }

  trigger(action) {
    this.onEmote(action);
  }

  setVisible(visible) {
    this.root.style.display = 'none';
  }
}

