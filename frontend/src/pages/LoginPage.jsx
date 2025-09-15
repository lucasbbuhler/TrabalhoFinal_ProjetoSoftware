import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { apiPost } from '../api/client';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      await login(email, password);
      nav('/');
    } catch (e2) {
      setErr(e2.message || 'Falha no login');
    } finally {
      setLoading(false);
    }
  }

  async function seedAndLoginAdmin() {
    setErr('');
    setLoading(true);
    try {
      await apiPost('/auth/register', { name: email, email, password });
      await login(email, password);
      nav('/');
    } catch (e2) {
      try { await login(email, password); nav('/'); }
      catch { setErr(e2.message || 'Falha no login/registro'); }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0f0e] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-6">Entrar</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">E-mail</label>
            <input
              className="w-full rounded-lg bg-white text-black px-4 py-3 outline-none"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              placeholder="voce@email.com"
              type="email"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-2">Senha</label>
            <input
              className="w-full rounded-lg bg-white text-black px-4 py-3 outline-none"
              value={password}
              onChange={e=>setPass(e.target.value)}
              placeholder="••••••••"
              type="password"
              required
            />
          </div>
          {err && <div className="text-rose-400 text-sm">{err}</div>}
          <div className="flex gap-2">
            <button disabled={loading} className="px-5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60">
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
            <button type="button" onClick={seedAndLoginAdmin} className="px-5 py-2 rounded-full border border-white/20">
              Registrar + Entrar
            </button>
          </div>
          <p className="text-xs text-white/60 mt-2">
            Não tem conta? Use “Registrar + Entrar” para criar uma rapidamente.
          </p>
        </form>
      </div>
    </div>
  );
}
