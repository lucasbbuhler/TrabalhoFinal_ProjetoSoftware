import { v4 as uuid } from 'uuid';

export class BookRepositoryFake {
  constructor() {
    this._books = []; 
  }

  async create({ title, authorName, publishedAt }) {
    const b = {
      id: uuid(),
      title,
      author_id: uuid(),
      author_name: authorName,
      published_at: publishedAt,
      status: 'AVAILABLE',
      created_at: new Date().toISOString(),
    };
    this._books.push(b);
    return b;
  }

  async findById(id) {
    return this._books.find(b => b.id === id) || null;
  }

  async list() {
    return [...this._books];
  }

  async update(id, data) {
    const i = this._books.findIndex(b => b.id === id);
    if (i < 0) return null;
    this._books[i] = { ...this._books[i], ...data };
    return this._books[i];
  }

  async remove(id) {
    const before = this._books.length;
    this._books = this._books.filter(b => b.id !== id);
    return this._books.length < before;
  }

  async setStatus(id, status) {
    const b = this._books.find(x => x.id === id);
    if (!b) return false;
    b.status = status;
    
  }
}

export class LoanRepositoryFake {
  constructor() { this._loans = []; }

  async openLoan({ bookId, borrowerName, borrowerContact, loanedAt, dueAt }) {
    const loan = {
      id: uuid(),
      book_id: bookId,
      borrower_name: borrowerName,
      borrower_contact: borrowerContact ?? null,
      loaned_at: loanedAt,
      due_at: dueAt,
      returned_at: null,
    };
    this._loans.push(loan);
    return loan;
  }

  async closeLoanFor(bookId, returnedAt) {
    const open = this._loans.find(l => l.book_id === bookId && l.returned_at == null);
    if (open) open.returned_at = returnedAt;
  }

  async hasOpenLoan(bookId) {
    return !!this._loans.find(l => l.book_id === bookId && l.returned_at == null);
  }

  async getOpenByBook(bookId) {
    return this._loans.find(l => l.book_id === bookId && l.returned_at == null) || null;
  }
}
