import { makeBookService } from "../infra/factories.js";
const bookService = makeBookService();


export const BookController = {
  async list(req, res) {
    const { q, status, page = 1, limit = 20 } = req.query;
    const data = await bookService.list({ q, status, limit: Number(limit), offset: (Number(page)-1)*Number(limit) });
    res.json(data);
  },
  async get(req, res) {
    const one = await bookService.get(req.params.id);
    if (!one) return res.status(404).json({ error: 'não encontrado' });
    res.json(one);
  },
  async create(req, res) {
    try { res.status(201).json(await bookService.create(req.body)); }
    catch (e) { res.status(400).json({ error: String(e.message || e) }); }
  },
  async update(req, res) {
    try {
      const up = await bookService.update(req.params.id, req.body);
      if (!up) return res.status(404).json({ error: 'não encontrado' });
      res.json(up);
    } catch (e) { res.status(400).json({ error: String(e.message || e) }); }
  },
  async remove(req, res) {
    await bookService.remove(req.params.id);
    res.status(204).end();
  }
};
