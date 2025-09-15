import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { resetSchema, truncateAll, closeDb } from './setup-db.js';
import { registerAndLogin } from './helpers.js';

describe('Books (integração)', () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it('CRUD', async () => {
    const adminToken = await registerAndLogin('m@ex.com', '123456');

    // Create
    const create = await request(app)
      .post('/api/books')
      .set('authorization', `Bearer ${adminToken}`)
      .send({
        title: '1984',
        authorName: 'George Orwell',
        publishedAt: '1949-06-08',
      });
    expect(create.status).toBe(201);
    const id = create.body.id;

    // List
    const list = await request(app).get('/api/books');
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);
    expect(list.body.length).toBe(1);

    // Get
    const get = await request(app).get(`/api/books/${id}`);
    expect(get.status).toBe(200);
    expect(get.body.title).toBe('1984');

    // Update
    const upd = await request(app)
      .put(`/api/books/${id}`)
      .set('authorization', `Bearer ${adminToken}`)
      .send({ title: '1984 (rev)' });
    expect(upd.status).toBe(200);
    expect(upd.body.title).toMatch(/rev/);

    // Delete
    const del = await request(app)
      .delete(`/api/books/${id}`)
      .set('authorization', `Bearer ${adminToken}`);
    expect(del.status).toBe(204);
  });
});
