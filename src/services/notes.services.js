import { nanoid } from 'nanoid';
import { NoteRepo } from '../repositories/note.repo.js';

export const NoteService = {
  async list(userId) {
    return NoteRepo.all(userId);
  },
  async create(userId, { title = '', description = '' }) {
    const note = { id: nanoid(), title, description, updatedAt: new Date().toISOString() };
    return NoteRepo.add(userId, note);
  },
  async update(userId, id, changes) {
    const updated = await NoteRepo.update(userId, id, changes);
    if (!updated) { const e = new Error('Note not found'); e.status = 404; throw e; }
    return updated;
  },
  async remove(userId, id) {
    const ok = await NoteRepo.remove(userId, id);
    if (!ok) { const e = new Error('Note not found'); e.status = 404; throw e; }
    return;
  },
};
