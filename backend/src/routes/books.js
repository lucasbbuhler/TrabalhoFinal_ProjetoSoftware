import { Router } from 'express';
import { ensureAuth, ensureAdmin } from '../middlewares/auth.js';
import { BookController } from '../controllers/BookController.js';

const r = Router();
r.get('/', BookController.list);
r.get('/:id', BookController.get);
r.post('/', ensureAuth, BookController.create);
r.put('/:id', ensureAuth, BookController.update);
r.delete('/:id', ensureAuth, ensureAdmin, BookController.remove);
export default r;
