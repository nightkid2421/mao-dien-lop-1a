export function speechDuration(text) {
  return Math.min(12000, 6000 + [...text].length * 35);
}

// One current utterance per student; only server-confirmed, fresh messages qualify.
export class SpeechTimeline {
  constructor({now = Date.now, monotonicNow = () => performance.now()} = {}) {
    this.now = now;
    this.monotonicNow = monotonicNow;
    this.entries = new Map();
    this.seen = new Set();
    this.enabled = false;
  }

  setContext({identity, mode, enabled}) {
    const changedIdentity = identity !== this.identity;
    if (changedIdentity || mode !== this.mode || Boolean(enabled) !== this.enabled) {
      this.entries.clear();
      this.enteredAt = this.monotonicNow();
    }
    if (changedIdentity || !enabled) this.seen.clear();
    this.identity = identity;
    this.mode = mode;
    this.enabled = Boolean(enabled);
  }

  push(message) {
    if (!this.enabled || message.mode !== this.mode || typeof message.text !== 'string' ||
      !message.text.trim() || typeof message.senderId !== 'string' || !/^\d{1,20}$/.test(message.id) || !Number.isFinite(message.createdAt)) return false;
    const age = this.now() - message.createdAt;
    const expiresAt = message.createdAt + speechDuration(message.text);
    // Monotonic elapsed time tolerates learning the server's clock offset on first connection.
    if (age < -2000 || expiresAt <= this.now() || age > this.monotonicNow() - this.enteredAt + 500) return false;
    const key = `${message.mode}:${message.id}`;
    if (this.seen.has(key)) return false;
    this.seen.add(key);
    while (this.seen.size > 200) this.seen.delete(this.seen.values().next().value);
    const previous = this.entries.get(message.senderId);
    if (previous && BigInt(previous.message.id) >= BigInt(message.id)) return false;
    this.entries.set(message.senderId, {message, expiresAt});
    return true;
  }

  active() {
    for (const [id, entry] of this.entries) if (entry.expiresAt <= this.now()) this.entries.delete(id);
    return this.entries;
  }
}
