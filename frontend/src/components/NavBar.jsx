import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const linkStyle = ({ isActive }) =>
  'px-3 py-2 rounded-md text-sm ' + (isActive ? 'bg-white/10' : 'hover:bg-white/5');

export default function NavBar() {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const nav = useNavigate();

  function doLogout() {
    logout();
    nav('/login');
  }

  return (
    <header className="w-full bg-[#0f1412] border-b border-white/10">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="text-white font-semibold tracking-wide">Biblioteca</Link>
        <nav className="flex gap-2 text-white/90 items-center">
          <NavLink to="/" className={linkStyle}>Todos Livros</NavLink>
          {!isAuthenticated ? (
            <NavLink to="/login" className={linkStyle}>Entrar</NavLink>
          ) : (
            <button onClick={doLogout} className="px-3 py-2 rounded-md text-sm hover:bg-white/5">Sair</button>
          )}
        </nav>
      </div>
    </header>
  );
}
