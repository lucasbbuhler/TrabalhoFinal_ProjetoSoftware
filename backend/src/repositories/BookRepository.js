import { query } from '../config/db.js';
import { IBookRepository } from './IBookRepository.js';
import { v4 as uuid } from 'uuid';

export class BookRepositoryPg extends IBookRepository {
  async list({ q = '', status, limit = 20, offset = 0 } = {}) {
    const params = [];
    const where = [];
    if (q) { params.push(`%${q}%`); where.push(`(b.title ILIKE $${params.length} OR a.name ILIKE $${params.length})`); }
    if (status) { params.push(status); where.push(`b.status = $${params.length}`); }
    const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
    const sql = `
      SELECT b.id, b.title, b.published_at, b.status, b.created_at,
             a.id as author_id, a.name as author_name
      FROM books b
      JOIN authors a ON a.id = b.author_id
      ${whereSql}
      ORDER BY b.created_at DESC
      LIMIT ${limit} OFFSET ${offset}`;
    const { rows } = await query(sql, params);
    return rows;
  }

  async findById(id) {
    const { rows } = await query(`
      SELECT b.id, b.title, b.published_at, b.status, b.created_at,
             a.id as author_id, a.name as author_name
      FROM books b
      JOIN authors a ON a.id = b.author_id
      WHERE b.id = $1
    `, [id]);
    return rows[0] || null;
  }

  async #upsertAuthorByName(name) {
    const { rows } = await query(`
      INSERT INTO authors (id, name) VALUES ($1, $2)
      ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
      RETURNING id
    `, [uuid(), name]);
    return rows[0].id;
  }

  async create({ title, authorName, publishedAt }) {
    const authorId = await this.#upsertAuthorByName(authorName);
    const id = uuid();
    await query(
      `INSERT INTO books (id, title, author_id, published_at, status)
       VALUES ($1,$2,$3,$4,'AVAILABLE')`,
      [id, title, authorId, publishedAt]
    );
    return this.findById(id);
  }

  async update(id, { title, authorName, publishedAt }) {
    const book = await this.findById(id);
    if (!book) return null;
    const authorId = authorName ? await this.#upsertAuthorByName(authorName) : book.author_id;
    await query(`
      UPDATE books SET
        title = COALESCE($2,title),
        author_id = COALESCE($3,author_id),
        published_at = COALESCE($4,published_at)
      WHERE id = $1
    `, [id, title || null, authorId || null, publishedAt || null]);
    return this.findById(id);
  }

  async remove(id) {
    await query('DELETE FROM books WHERE id=$1', [id]);
  }

  async setStatus(id, status) {
  if (!['AVAILABLE', 'LOANED'].includes(status)) {
    throw new Error('status inválido');
  }
  await query('UPDATE books SET status=$2 WHERE id=$1', [id, status]);
}

}
