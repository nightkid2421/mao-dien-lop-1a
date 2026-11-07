export const progressKey = name => name.normalize('NFC').trim().toLocaleLowerCase('vi');

export function readPlayers(storage) {
  try {
    const entries = JSON.parse(storage.getItem('mao-dien-players') || '[]');
    return Array.isArray(entries) ? entries.filter(p => typeof p.name === 'string' && p.name.trim() && Number.isSafeInteger(p.score) && Number.isSafeInteger(p.level) && p.level > 0) : [];
  } catch { return []; }
}

export function rankPlayers(players) {
  let previousScore, rank;
  return [...players].sort((a,b) => b.score-a.score || a.name.localeCompare(b.name,'vi')).map((player,index) => {
    if (player.score !== previousScore) rank=index+1;
    previousScore=player.score;
    return {...player, rank};
  });
}
