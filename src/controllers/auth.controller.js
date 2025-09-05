import { AuthService } from '../services/auth.services.js';

export const AuthController = {
  async register(req, res, next) {
    try {
      const { email, password } = req.body || {};
      if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
      const user = await AuthService.register(email, password);
      return res.status(201).json({ message: 'Registered', user });
    } catch (e) { next(e); }
  },
  async login(req, res, next) {
    try {
      const { email, password } = req.body || {};
      const { token } = await AuthService.login(email, password);
      return res.json({ token });
    } catch (e) { next(e); }
  },
};
