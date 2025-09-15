import { query } from '../config/db.js';
import { ILoanRepository } from './ILoanRepositry.js';
import { v4 as uuid } from 'uuid';

export class LoanRepositoryPg extends ILoanRepository {
  async hasOpenLoan(bookId) {
    const { rows } = await query(
      'SELECT 1 FROM loans WHERE book_id=$1 AND returned_at IS NULL LIMIT 1',
      [bookId]
    );
    return rows.length > 0;
  }

  async openLoan({ bookId, borrowerName, borrowerContact, loanedAt, dueAt }) {
    const id = uuid();
    await query(
      `INSERT INTO loans
         (id, book_id, loaned_at, due_at, borrower_name, borrower_contact)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [id, bookId, loanedAt, dueAt, borrowerName, borrowerContact || null]
    );
    const { rows } = await query('SELECT * FROM loans WHERE id=$1', [id]);
    return rows[0];
  }

  async closeLoanFor(bookId, returnedAt) {
    await query(
      'UPDATE loans SET returned_at=$2 WHERE book_id=$1 AND returned_at IS NULL',
      [bookId, returnedAt]
    );
  }

  async getOpenByBook(bookId) {
    const { rows } = await query(
      'SELECT * FROM loans WHERE book_id=$1 AND returned_at IS NULL LIMIT 1',
      [bookId]
    );
    return rows[0] || null;
  }

  async findOpenByBook(bookId) {
    const { rows } = await query(
      `SELECT
         id,
         book_id,
         loaned_at,
         due_at,
         returned_at,
         borrower_name,
         borrower_contact
       FROM loans
       WHERE book_id = $1 AND returned_at IS NULL
       LIMIT 1`,
      [bookId]
    );
    return rows[0] || null;
  }
}
