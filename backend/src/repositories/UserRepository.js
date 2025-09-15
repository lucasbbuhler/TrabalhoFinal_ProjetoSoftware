import { query } from '../config/db.js';
import { v4 as uuid } from 'uuid';
import { IUserRepository } from './IUserRepository.js';

export class UserRepositoryPg extends IUserRepository {
  async findByEmail(email) {
    const { rows } = await query('SELECT * FROM users WHERE email=$1', [email]);
    return rows[0] || null;
  }
  async findById(id) {
    const { rows } = await query('SELECT * FROM users WHERE id=$1', [id]);
    return rows[0] || null;
  }
  async create({ name, email, passwordHash, role = 'ADMIN' }) {
    const id = uuid();
    await query(
      'INSERT INTO users(id,name,email,password_hash,role) VALUES ($1,$2,$3,$4,$5)',
      [id, name, email, passwordHash, role]
    );
    return this.findById(id);
  }
}
