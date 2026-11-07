import {createHash} from 'node:crypto';

export const chatRetentionMs = 60 * 60 * 1000;
export function presenceTokenHash(token) {
  return typeof token === 'string' && /^[a-zA-Z0-9_-]{32,100}$/.test(token)
    ? createHash('sha256').update(token).digest('hex') : null;
}
const fail = (status, message) => Object.assign(new Error(message), {status});
const messagePayload = row => ({
  id: String(row.id), clientMessageId: row.client_message_id, senderId: row.sender_id,
  name: row.name, color: row.color, mode: row.mode, text: row.body, createdAt: Number(row.created_at)
});

export async function readRoomChat(store, mode, now = Date.now(), knownIds = []) {
  const {rows} = await store.query(`SELECT * FROM chat_messages
    WHERE mode=$1 AND created_at>=$2 ORDER BY id DESC LIMIT 40`, [mode, now - chatRetentionMs]);
  // Acknowledge concrete IDs instead of a high-water cursor: concurrent commits and
  // lost responses are recovered, without retransmitting the full history each heartbeat.
  const known = new Set(Array.isArray(knownIds) ? knownIds.slice(0,40).filter(id=>typeof id==='string'&&/^\d{1,20}$/.test(id)) : []);
  return {mode, messages: rows.reverse().filter(row=>!known.has(String(row.id))).map(messagePayload)};
}

export function installChatRoutes(app, store) {
  app.post('/api/chat', async (req, res) => {
    const {clientId, chatToken, mode, requestId} = req.body ?? {};
    const tokenHash = presenceTokenHash(chatToken);
    if (!tokenHash || typeof clientId !== 'string' || !/^[a-zA-Z0-9_-]{8,64}$/.test(clientId)) {
      throw fail(403, 'Em hãy kết nối lại với lớp trước khi gửi tin nhắn.');
    }
    if (!['yard', 'class'].includes(mode)) throw fail(400, 'Khu vực trò chuyện không hợp lệ.');
    if (typeof requestId !== 'string' || !/^[a-zA-Z0-9_-]{16,80}$/.test(requestId)) throw fail(400, 'Thiếu mã tin nhắn.');
    const raw = req.body.text;
    if (typeof raw !== 'string' || !raw.trim() || [...raw].length > 200) throw fail(400, 'Tin nhắn cần có từ 1 đến 200 ký tự.');
    const text = raw.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/gu, ' ').trim();
    if (!text) throw fail(400, 'Em hãy nhập lời nhắn cho các bạn.');
    const now = Date.now();
    const result = await store.transaction(async tx => {
      // Locking the sender serializes concurrent sends and enforces the cooldown atomically.
      const {rows} = await tx.query('SELECT * FROM presence WHERE id=$1 FOR UPDATE', [clientId]);
      const sender = rows[0];
      if (!sender || sender.chat_token_hash !== tokenHash) throw fail(403, 'Phiên trò chuyện chưa kết nối. Em thử lại nhé.');
      if (Number(sender.updated_at) < now - 6000 || sender.mode !== mode) throw fail(409, 'Em đang chuyển khu vực. Hãy đợi kết nối rồi gửi lại nhé.');
      const cached = await tx.query('SELECT * FROM chat_messages WHERE sender_id=$1 AND client_message_id=$2', [clientId, requestId]);
      if (cached.rows[0]) {
        const old = cached.rows[0];
        if (old.mode !== mode || old.body !== text) throw fail(409, 'Mã tin nhắn đã được sử dụng. Em soạn lại lời nhắn nhé.');
        return old;
      }
      const recent = await tx.query('SELECT id FROM chat_messages WHERE sender_id=$1 AND created_at>$2 LIMIT 1', [clientId, now - 1500]);
      if (recent.rows.length) throw fail(429, 'Em chờ một chút rồi gửi tiếp nhé.');
      const inserted = await tx.query(`INSERT INTO chat_messages(sender_id,client_message_id,name,color,mode,body,created_at)
        VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *`, [clientId, requestId, sender.name, sender.color, mode, text, now]);
      return inserted.rows[0];
    });
    await store.query('DELETE FROM chat_messages WHERE created_at<$1', [now - chatRetentionMs]);
    res.json({message: messagePayload(result)});
  });
}
