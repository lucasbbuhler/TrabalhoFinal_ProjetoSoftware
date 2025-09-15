import { describe, it, expect, vi, beforeEach } from 'vitest';
import jwt from 'jsonwebtoken';
import { ensureAuth, ensureAdmin } from '../../src/middlewares/auth.js';

function makeRes() {
  return {
    statusCode: 200,
    body: null,
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; },
  };
}

describe('middlewares/auth', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('ensureAuth', () => {

    it('Bearer token válido', () => {
      vi.spyOn(jwt, 'verify').mockReturnValueOnce({ id: 'u42', role: 'ADMIN' });

      const req = { headers: { authorization: 'Bearer tok' } };
      const res = makeRes();
      const next = vi.fn();

      ensureAuth(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(req.user).toMatchObject({ id: 'u42', role: 'ADMIN' });
    });

    it('401 sem header', () => {
      const req = { headers: {} };
      const res = makeRes();
      const next = vi.fn();

      ensureAuth(req, res, next);

      expect(res.statusCode).toBe(401);
      expect(res.body.error).toMatch(/ausente/i);
      expect(next).not.toHaveBeenCalled();
    });

    it('401 token inválido', () => {
      vi.spyOn(jwt, 'verify').mockImplementationOnce(() => { throw new Error('bad'); });
      const req = { headers: { authorization: 'Bearer tok' } };
      const res = makeRes();
      const next = vi.fn();

      ensureAuth(req, res, next);

      expect(res.statusCode).toBe(401);
      expect(res.body.error).toMatch(/inválido/i);
      expect(next).not.toHaveBeenCalled();
    });

    it('401 se payload não tem id', () => {
      vi.spyOn(jwt, 'verify').mockReturnValueOnce({ role: 'MEMBER' });
      const req = { headers: { authorization: 'Bearer tok' } };
      const res = makeRes();
      const next = vi.fn();

      ensureAuth(req, res, next);

      expect(res.statusCode).toBe(401);
      expect(res.body.error).toMatch(/id ausente/i);
      expect(next).not.toHaveBeenCalled();
    });
  });

});
