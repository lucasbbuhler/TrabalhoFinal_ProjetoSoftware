import { describe, it, beforeAll, afterAll, afterEach, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { resetSchema, truncateAll, closeDb } from '../integration/setup-db.js';
import { registerAndLogin } from '../integration/helpers.js';

describe.sequential('E2E - Login + Criar Livro', () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it('loga e cria 1 livro', async () => {
    const email = `e2e.create.${Date.now()}@x.com`;
    const token = await registerAndLogin(email, '123456', 'E2E Create');

    const create = await request(app)
      .post('/api/books')
      .set('authorization', `Bearer ${token}`)
      .send({
        title: 'O Alienista',
        authorName: 'Machado de Assis',
        publishedAt: '1882-03-15',
      });

    expect(create.status).toBe(201);
    expect(create.body?.id).toBeDefined();

    const list = await request(app).get('/api/books');
    expect(list.status).toBe(200);
    const items = list.body.items ?? list.body;
    expect(items.length).toBe(1);
  });
});
