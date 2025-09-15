import { useState } from 'react';
import { apiPost } from '../api/client';

export default function AddBookPage() {
  const [title, setTitle] = useState('');
  const [authorName, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [status, setStatus] = useState('AVAILABLE');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');

  const token = localStorage.getItem('token');

  function toPublishedAt(y) {
    if (!/^\d{4}$/.test(y)) return '';
    return `${y}-01-01`;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(''); setOk('');

    if (!title.trim() || !authorName.trim() || !/^\d{4}$/.test(year)) {
      setError('Preencha título, autor e um ano válido (YYYY).');
      return;
    }
    const publishedAt = toPublishedAt(year);
    setSaving(true);
    try {
      const created = await apiPost('/books', { title, authorName, publishedAt }, token);
      setOk(`Livro criado: ${created.title}`);
      setTitle(''); setAuthor(''); setYear('');
    } catch (err) {
      setError(err.message || 'Erro ao salvar.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0f0e] text-white">
      <div className="max-w-3xl mx-auto px-6 pt-10">
        <h1 className="text-3xl font-semibold mb-8">Adicionar Novo Livro</h1>

        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Título do Livro</label>
            <input
              className="w-full rounded-lg bg-white text-black px-4 py-3 outline-none"
              placeholder="Ex.: 1984"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Autor</label>
            <input
              className="w-full rounded-lg bg-white text-black px-4 py-3 outline-none"
              placeholder="Ex.: George Orwell"
              value={authorName}
              onChange={e => setAuthor(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Ano de Publicação</label>
            <input
              type="number"
              min="1000" max="9999"
              className="w-full rounded-lg bg-white text-black px-4 py-3 outline-none"
              placeholder="Ex.: 1949"
              value={year}
              onChange={e => setYear(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button type="button"
              onClick={() => setStatus('AVAILABLE')}
              className={`px-4 py-2 rounded-lg border ${status === 'AVAILABLE'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-white/20 text-white/60'}`}>
              Disponível
            </button>
          </div>

          {error && <div className="text-rose-400 text-sm">{error}</div>}
          {ok && <div className="text-emerald-400 text-sm">{ok}</div>}

          <div className="pt-2">
            <button
              disabled={saving}
              className="px-5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60">
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
