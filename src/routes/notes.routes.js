import { Router } from 'express';
import { NoteController } from '../controllers/note.controller.js';
import { auth } from '../middleware/auth.js';

const r = Router();
r.get('/notes', auth, NoteController.list);
r.post('/notes', auth, NoteController.create);
r.put('/notes/:id', auth, NoteController.update);
r.delete('/notes/:id', auth, NoteController.remove);
export default r;
