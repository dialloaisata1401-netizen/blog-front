import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore.js';

function Navbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-indigo-600 text-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold">
          Mon Blog
        </Link>
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/friends" className="text-sm hover:underline">
              Mes amis
            </Link>
            <span className="text-sm">@{user.username}</span>
            <button onClick={handleLogout} className="rounded bg-white/20 px-3 py-1 text-sm hover:bg-white/30">
              Déconnexion
            </button>
          </div>
        ) : (
          <div className="flex gap-4 text-sm">
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
