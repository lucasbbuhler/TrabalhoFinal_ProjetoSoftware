import { describe, it, beforeAll, afterAll, afterEach, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { resetSchema, truncateAll, closeDb } from '../integration/setup-db.js';
import { registerAndLogin } from '../integration/helpers.js';

describe.sequential('E2E - Login', () => {
  beforeAll(async () => { await resetSchema(); });
  afterEach(async () => { await truncateAll(); });
  afterAll(async () => { await closeDb(); });

  it('registra e faz login', async () => {
    const token = await registerAndLogin('e2e1@x.com', '123456', 'E2E1');
    expect(token).toBeTypeOf('string');

    const me = await request(app)
      .get('/api/books')
      .set('authorization', `Bearer ${token}`);
    expect([200, 204]).toContain(me.status);
  });
});
