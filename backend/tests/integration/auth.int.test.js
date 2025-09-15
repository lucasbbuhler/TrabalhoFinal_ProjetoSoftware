import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { resetSchema, truncateAll, closeDb } from './setup-db.js';

describe('Auth (integração)', () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it('register + login retorna token', async () => {
    const reg = await request(app).post('/api/auth/register')
      .send({ name:'Lucas', email:'lucas@email.com', password:'123456' });
    expect(reg.status).toBe(201);

    const log = await request(app).post('/api/auth/login')
      .send({ email:'lucas@email.com', password:'123456' });
    expect(log.status).toBe(200);
    expect(typeof log.body.token).toBe('string');
  });
});
