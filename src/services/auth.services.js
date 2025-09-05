import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';
import { UserRepo } from '../repositories/user.repo.js';
import { NoteRepo } from '../repositories/note.repo.js';
import { config } from '../config/env.js';

export const AuthService = {
  async register(email, password) {
    const exists = await UserRepo.findByEmail(email);
    if (exists) {
      const err = new Error('Email already registered'); err.status = 409; throw err;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = { id: nanoid(), email, passwordHash };
    await UserRepo.create(user);
    NoteRepo.ensureUser(user.id);
    return { id: user.id, email: user.email };
  },

  async login(email, password) {
    const user = await UserRepo.findByEmail(email);
    if (!user) { const e = new Error('Invalid credentials'); e.status = 400; throw e; }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) { const e = new Error('Invalid credentials'); e.status = 400; throw e; }
    const token = jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, { expiresIn: '7d' });
    return { token };
  },
};
