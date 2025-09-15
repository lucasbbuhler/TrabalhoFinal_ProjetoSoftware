import request from 'supertest';
import app from '../../src/app.js';

export async function registerAndLogin(
  email = `${prefix}+${Date.now()}_${Math.random().toString(36).slice(2)}@ex.com`,
  password = '123456',
  name = 'User'
) {
  // registra
  const reg = await request(app).post('/api/auth/register').send({ name, email, password });
  if (reg.status !== 201) {
    throw new Error(`falha no registro: ${reg.status} ${JSON.stringify(reg.body)}`);
  }
  // faz login
  const log = await request(app).post('/api/auth/login').send({ email, password });
  if (log.status !== 200 || !log.body?.token) {
    throw new Error(`falha no login: ${log.status} ${JSON.stringify(log.body)}`);
  }
  return log.body.token;
}
