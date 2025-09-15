import { makeAuthService } from '../infra/factories.js';

const authService = makeAuthService();

export const AuthController = {
  async register(req, res) {
    try { res.status(201).json(await authService.register(req.body)); }
    catch (e) { res.status(400).json({ error: String(e.message || e) }); }
  },
  async login(req, res) {
    try { res.json(await authService.login(req.body)); }
    catch (e) { res.status(401).json({ error: String(e.message || e) }); }
  },
};
