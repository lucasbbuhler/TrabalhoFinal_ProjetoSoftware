import { z } from 'zod';

const BookCreateSchema = z.object({
  title: z.string().min(1),
  authorName: z.string().min(1),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});

export class BookService {
  constructor(repo) { this.repo = repo; }
  list(params) { return this.repo.list(params); }
  get(id) { return this.repo.findById(id); }

  async create(data) {
    const parsed = BookCreateSchema.parse(data);
    return this.repo.create(parsed);
  }

  async update(id, data) {
    if (data.publishedAt && !/^\d{4}-\d{2}-\d{2}$/.test(data.publishedAt)) {
      throw new Error('publishedAt inválido');
    }
    return this.repo.update(id, data);
  }

  async remove(id) {
    const removed = await this.repo.remove(id);
    return !!removed;
  }

  async setStatus(id, status) {
    if (!['AVAILABLE', 'LOANED'].includes(status)) {
      throw new Error('status inválido');
    }
    return this.repo.setStatus(id, status);
  }
}
