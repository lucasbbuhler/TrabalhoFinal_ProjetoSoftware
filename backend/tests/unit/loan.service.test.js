import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../../src/config/db.js', () => ({
  query: vi.fn(async () => ({ rows: [], rowCount: 0 }))
}));

import { LoanService } from '../../src/services/LoanService.js';
import { LoanRepositoryFake, BookRepositoryFake } from './mocks.js';

describe('LoanService (unit)', () => {
  let books, loans, svc, bookId;

  beforeEach(async () => {
    books = new BookRepositoryFake();
    loans = new LoanRepositoryFake();
    svc = new LoanService(loans, books);
    const b = await books.create({
      title: '1984',
      authorName: 'Orwell',
      publishedAt: '1949-06-08'
    });
    bookId = b.id;
    await books.setStatus(bookId, 'AVAILABLE');
  });

  it('empresta livro disponível', async () => {
    const out = await svc.borrow({
      bookId,
      borrowerName: 'Fulano',
      borrowerContact: '9999-9999',
      days: 7
    });
    expect(out.bookId).toBe(bookId);
    const open = await loans.getOpenByBook(bookId);
    expect(open).not.toBeNull();
  });

  it('bloqueia empréstimo duplicado', async () => {
    await svc.borrow({ bookId, borrowerName: 'A' });
    await expect(svc.borrow({ bookId, borrowerName: 'B' }))
      .rejects.toThrow(/já existe empréstimo/i);
  });

  it('devolve e encerra empréstimo', async () => {
    await svc.borrow({ bookId, borrowerName: 'A' });
    const ret = await svc.giveBack({ bookId });
    expect(ret.ok).toBe(true);
    const open = await loans.getOpenByBook(bookId);
    expect(open).toBeNull();
  });
});
