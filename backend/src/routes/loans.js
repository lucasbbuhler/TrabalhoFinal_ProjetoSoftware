import { Router } from 'express';
import { ensureAuth } from '../middlewares/auth.js';
import { borrow, giveBack, openByBook } from '../controllers/LoanController.js';

const r = Router();

r.get('/books/:id/open', ensureAuth, openByBook);
r.post('/books/:id/loan', ensureAuth, borrow);
r.post('/books/:id/return', ensureAuth, giveBack);

export default r;
