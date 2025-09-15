const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { authorization: `Bearer ${token}` } : {};
}

export async function apiGet(path) {
  const r = await fetch(`${API}${path}`, { headers: { ...authHeaders() } });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
export async function apiPost(path, body) {
  const r = await fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...authHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 204) return null;
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export const listBooks = () => apiGet('/books');
export const getBook = (id) => apiGet(`/books/${id}`);
export const deleteBook = (id) => apiDel(`/books/${id}`);

export async function apiDel(path) {
  const r = await fetch(`${API}${path}`, {
    method: 'DELETE',
    headers: { ...authHeaders() },
  });

  if (r.status === 204) return null;

  if (!r.ok) {

    const msg = await r.text();
    throw new Error(msg || `Erro HTTP ${r.status}`);
  }

  const ct = r.headers.get('content-type') || '';
  return ct.includes('application/json') ? r.json() : null;
}


export async function getOpenLoan(bookId) {
  const r = await fetch(`${API}/loans/books/${bookId}/open`, {
    headers: { ...authHeaders() },
  });
  if (r.status === 204) return null;
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
export const loanBook = (bookId, { borrowerName, borrowerContact } = {}) =>
  apiPost(`/loans/books/${bookId}/loan`, { borrowerName, borrowerContact });

export const returnBook = (bookId) => apiPost(`/loans/books/${bookId}/return`);
