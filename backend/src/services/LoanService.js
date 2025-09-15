export class LoanService {
  constructor(loanRepo, bookRepo) {
    this.loans = loanRepo;
    this.books = bookRepo;
  }

  #httpError(status, message) {
    const e = new Error(message);
    e.status = status;
    return e;
  }

  async borrow({ bookId, borrowerName, borrowerContact, days }) {
    const book = await this.books.findById(bookId);
    if (!book) throw this.#httpError(404, 'Livro não encontrado');

    if (book.status === 'LOANED')
      throw this.#httpError(400, 'Já existe empréstimo em aberto para este livro');

    if (await this.loans.hasOpenLoan(bookId))
      throw this.#httpError(400, 'Já existe empréstimo em aberto para este livro');

    if (!borrowerName) throw this.#httpError(400, 'borrowerName obrigatório');

    const now = new Date();
    const due = new Date(now);
    const extra = Number(days) || Number(process.env.LOAN_DAYS) || 14;
    due.setDate(now.getDate() + extra);

    const row = await this.loans.openLoan({
      bookId,
      borrowerName,
      borrowerContact,
      loanedAt: now,
      dueAt: due.toISOString().slice(0, 10),
    });

    await this.books.setStatus(bookId, 'LOANED');

    return {
      loanId: row.id,
      bookId,
      borrowerName: row.borrower_name,
      borrowerContact: row.borrower_contact,
      loanedAt: row.loaned_at,
      dueAt: row.due_at,
    };
  }

  async giveBack({ bookId }) {
    const open = await this.loans.getOpenByBook(bookId);
    if (!open) throw this.#httpError(400, 'Não há empréstimo aberto para este livro');

    const now = new Date();
    await this.loans.closeLoanFor(bookId, now);
    await this.books.setStatus(bookId, 'AVAILABLE');

    return { ok: true, bookId, returnedAt: now.toISOString() };
  }

  async findOpenByBook(bookId) {
    return this.loans.getOpenByBook(bookId);
  }

  async getOpenByBook(bookId) {
    const row = await this.loans.findOpenByBook(bookId);
    if (!row) return null;
    return {
      id: row.id,
      bookId: row.book_id,
      loanedAt: row.loaned_at,
      dueAt: row.due_at,
      returnedAt: row.returned_at,
      borrowerName: row.borrower_name,
      borrowerContact: row.borrower_contact,
    };
  }
}
