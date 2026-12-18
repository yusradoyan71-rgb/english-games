// Keep a separate recent history per activity. Prefer unseen cards, then the oldest.
const drawFresh = (() => {
  const memory = new Map();
  return (name, pool, key, count = 1) => {
    const storageKey = 'english-games:v3:' + name;
    let history = memory.get(name);
    if (!history) {
      try { history = JSON.parse(localStorage.getItem(storageKey)); } catch {}
      if (!Array.isArray(history)) history = [];
    }
    const rank = new Map(history.map((id,i) => [id,i]));
    const unique = new Map(pool.map(item => [key(item),item]));
    const candidates = Array.from(unique, ([id,item]) => ({
      id, item, rank: rank.get(id) ?? (item.fresh ? -2 : -1), random: Math.random()
    }));
    candidates.sort((a,b) => a.rank-b.rank || a.random-b.random);
    const chosen = candidates.slice(0,count);
    const ids = new Set(chosen.map(c => c.id));
    history = history.filter(id => !ids.has(id)).concat([...ids]).slice(-1500);
    memory.set(name,history);
    try { localStorage.setItem(storageKey, JSON.stringify(history)); } catch {}
    return chosen.map(c => c.item);
  };
})();
