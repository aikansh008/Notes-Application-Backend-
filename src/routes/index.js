import { Router } from 'express';
import authRoutes from './auth.routes.js';
import noteRoutes from './notes.routes.js';

const api = Router();
api.use(authRoutes);
api.use(noteRoutes);

export default api;
