import { makeLoanService } from "../infra/factories.js";

const loanService = makeLoanService();

export async function borrow(req, res) {
  try {
    const bookId = req.params.id;
    const { borrowerName, borrowerContact, days } = req.body ?? {};
    const out = await loanService.borrow({ bookId, borrowerName, borrowerContact, days });
    res.status(201).json(out);
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || 'erro' });
  }
}

export async function giveBack(req, res) {
  try {
    const bookId = req.params.id;
    const out = await loanService.giveBack({ bookId });
    res.json(out);
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message || 'erro' });
  }
}

export async function openByBook(req, res) {
  try {
    const { id } = req.params;
    const loan = await loanService.getOpenByBook(id);
    if (!loan) return res.status(204).end();
    return res.status(200).json(loan);
  } catch (err) {
    console.error('[OPEN_BY_BOOK ERROR]', err);
    return res.status(500).json({ error: err.message });
  }
}