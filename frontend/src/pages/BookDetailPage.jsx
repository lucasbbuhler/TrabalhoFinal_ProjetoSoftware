import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getBook,
  getOpenLoan,
  loanBook,
  returnBook,
  deleteBook,
} from "../api/client";

export default function BookDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [book, setBook] = useState(null);
  const [openLoan, setOpenLoan] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [borrowerName, setBorrowerName] = useState("");
  const [borrowerContact, setBorrowerContact] = useState("");
  const [busy, setBusy] = useState(false);

  async function refetch() {
    const b = await getBook(id);
    setBook(b);
    try {
      const ol = await getOpenLoan(id);
      setOpenLoan(ol);
    } catch {
      setOpenLoan(null);
    }
  }

  useEffect(() => {
    refetch();
  }, [id]);

  async function handleLoan(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await loanBook(id, { borrowerName, borrowerContact });
      setFormOpen(false);
      setBorrowerName("");
      setBorrowerContact("");
      await refetch();
    } catch (err) {
      alert("Falha ao emprestar");
    } finally {
      setBusy(false);
    }
  }

  async function handleReturn() {
    setBusy(true);
    try {
      await returnBook(id);
      await refetch();
    } catch {
      alert("Falha ao devolver");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Tem certeza que deseja excluir este livro?")) return;
    setBusy(true);
    try {
      await deleteBook(id);
      nav("/");
    } catch (e) {
      alert(
        "Falha ao excluir (verifique se você é admin e se o livro não está emprestado)."
      );
    } finally {
      setBusy(false);
    }
  }

  if (!book) return <div className="p-6 text-white">Carregando…</div>;
  const isLoaned = book.status === "LOANED";

  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <nav className="text-sm text-white/60 mb-6 flex items-center gap-2">
        <button onClick={() => nav(-1)} className="hover:text-emerald-400">
          ← Voltar
        </button>
        <span>/</span>
        <Link to="/" className="hover:text-emerald-400">
          Livros
        </Link>
        <span>/</span>
        <span>Detalhes</span>
      </nav>

      <h1 className="text-3xl font-semibold mb-6">{book.title}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <div className="text-white/60 text-sm">Autor</div>
          <div className="text-lg">{book.author_name}</div>
        </div>
        <div>
          <div className="text-white/60 text-sm">Publicação</div>
          <div className="text-lg">
            {String(book.published_at).slice(0, 10)}
          </div>
        </div>
        <div>
          <div className="text-white/60 text-sm">Status</div>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
            ${
              isLoaned
                ? "bg-red-500/20 text-red-300 ring-1 ring-red-500/30"
                : "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/30"
            }`}
          >
            {isLoaned ? "Emprestado" : "Disponível"}
          </span>
          {isLoaned && openLoan && (
            <div className="mt-3 text-white/80">
              <div className="text-white/60 text-sm">Com</div>
              <div className="text-lg">
                {openLoan.borrower_name || openLoan.borrowerName || "—"}
              </div>
              {(openLoan.borrower_contact || openLoan.borrowerContact) && (
                <div className="text-sm text-white/60">
                  {openLoan.borrower_contact || openLoan.borrowerContact}
                </div>
              )}
              <div className="text-xs text-white/50 mt-1">
                Devolução até{" "}
                {String(openLoan.due_at || openLoan.dueAt).slice(0, 10)}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        {!isLoaned ? (
          <button
            disabled={busy}
            className="px-4 py-2 rounded-full bg-red-500/20 text-red-300 ring-1 ring-red-500/30 hover:bg-red-500/30"
            onClick={() => setFormOpen(true)}
          >
            Emprestar
          </button>
        ) : (
          <button
            disabled={busy}
            className="px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/30"
            onClick={handleReturn}
          >
            Devolver
          </button>
        )}

        {/* excluir — desabilitado quando emprestado */}
        <button
          disabled={busy || isLoaned}
          onClick={handleDelete}
          className={`px-4 py-2 rounded-full ring-1 ${
            isLoaned
              ? "bg-white/5 text-white/40 ring-white/10 cursor-not-allowed"
              : "bg-rose-500/20 text-rose-300 ring-rose-500/30 hover:bg-rose-500/30"
          }`}
          title={isLoaned ? "Devolva antes de excluir" : "Excluir livro"}
        >
          Excluir
        </button>
      </div>

      {formOpen && !isLoaned && (
        <form onSubmit={handleLoan} className="mt-6 max-w-md space-y-4">
          <div>
            <label className="block text-sm text-white/70 mb-1">
              Nome de quem pega
            </label>
            <input
              className="w-full bg-black/40 border border-white/10 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500/40"
              value={borrowerName}
              onChange={(e) => setBorrowerName(e.target.value)}
              placeholder="Ex.: João Silva"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-1">
              Contato (opcional)
            </label>
            <input
              className="w-full bg-black/40 border border-white/10 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500/40"
              value={borrowerContact}
              onChange={(e) => setBorrowerContact(e.target.value)}
              placeholder="telefone ou e-mail"
            />
          </div>
          <div className="flex gap-3">
            <button
              disabled={busy}
              type="submit"
              className="px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-500 text-black font-medium"
            >
              Confirmar Empréstimo
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20"
              onClick={() => setFormOpen(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
