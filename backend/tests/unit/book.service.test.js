import { describe, it, expect } from 'vitest';
import { BookService } from '../../src/services/BookService.js';
import { BookRepositoryFake } from './mocks.js';

describe('BookService', () => {
  it('cria livro válido', async () => {
    const svc = new BookService(new BookRepositoryFake());
    const b = await svc.create({
      title: '1984',
      authorName: 'George Orwell',
      publishedAt: '1949-06-08',
    });
    expect(b.id).toBeDefined();
    expect(b.title).toBe('1984');
  });

  it('update em id inexistente', async () => {
    const svc = new BookService(new BookRepositoryFake());
    const up = await svc.update('999', { title: 'Nada' });
    expect(up).toBeNull();
  });

  it('setStatus', async () => {
  const repo = new BookRepositoryFake();
  const svc  = new BookService(repo);
  const b    = await svc.create({ title: 'T', authorName: 'A', publishedAt: '2000-01-01' });

  await expect(svc.setStatus(b.id, 'AVAILABLE')).resolves.toBeUndefined();

  await expect(svc.setStatus(b.id, 'INVALID')).rejects.toThrow('status inválido');
});

it('remove id inexistente', async () => {
  const svc = new BookService(new BookRepositoryFake());
  const res = await svc.remove('does-not-exist');
  expect(res).toBe(false);
});

});
