import { Router } from 'express';
import auth from './auth.js';
import books from './books.js';
import loans from './loans.js';

const r = Router();
r.get('/ping', (req, res) => res.json({ pong: true }));
r.use('/auth', auth);
r.use('/books', books);
r.use('/loans', loans);
export default r;
