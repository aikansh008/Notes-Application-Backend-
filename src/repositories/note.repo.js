const notesByUser = new Map(); 
export const NoteRepo = {
  async all(userId) {
    const list = notesByUser.get(userId) || [];
    return [...list].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },
  async add(userId, note) {
    const list = notesByUser.get(userId) || [];
    list.unshift(note);
    notesByUser.set(userId, list);
    return note;
  },
  async update(userId, id, changes) {
    const list = notesByUser.get(userId) || [];
    const idx = list.findIndex(n => n.id === id);
    if (idx === -1) return null;
    const updated = { ...list[idx], ...changes, updatedAt: new Date().toISOString() };
    list[idx] = updated;
    return updated;
  },
  async remove(userId, id) {
    const list = notesByUser.get(userId) || [];
    const idx = list.findIndex(n => n.id === id);
    if (idx === -1) return false;
    list.splice(idx, 1);
    return true;
  },
  ensureUser(userId) {
    if (!notesByUser.has(userId)) notesByUser.set(userId, []);
  },
};
