import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { listBooks } from '../api/client';

export default function BooksListPage() {
  const [books, setBooks] = useState([]);
  const [busy, setBusy] = useState(false);
  const location = useLocation();

  async function load() {
    setBusy(true);
    try {
      const data = await listBooks();
      setBooks(data);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => { load(); }, [location.key]);

  return (
    <div className="max-w-5xl mx-auto p-6 text-white">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Livros</h1>
        <div className="flex gap-3">
          <Link
            to="/add"
            className="px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-black font-medium"
          >
            Novo Livro
          </Link>
        </div>
      </div>

      <div className="grid gap-3">
        {books.map((b) => {
          const isLoaned = b.status === 'LOANED';
          return (
            <Link
              to={`/books/${b.id}`}
              key={b.id}
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-3"
            >
              <div className="flex flex-col">
                <span className="text-lg font-medium">{b.title}</span>
                <span className="text-white/60 text-sm">{b.author_name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                  ${isLoaned
                    ? 'bg-red-500/20 text-red-300 ring-1 ring-red-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/30'}`}>
                  {isLoaned ? 'Emprestado' : 'Disponível'}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
