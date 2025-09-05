import { NoteService } from '../services/notes.services.js';

export const NoteController = {
  async list(req, res, next) {
    try { return res.json(await NoteService.list(req.user.id)); }
    catch (e) { next(e); }
  },
  async create(req, res, next) {
    try { return res.status(201).json(await NoteService.create(req.user.id, req.body || {})); }
    catch (e) { next(e); }
  },
  async update(req, res, next) {
    try { return res.json(await NoteService.update(req.user.id, req.params.id, req.body || {})); }
    catch (e) { next(e); }
  },
  async remove(req, res, next) {
    try { await NoteService.remove(req.user.id, req.params.id); return res.status(204).end(); }
    catch (e) { next(e); }
  },
};
