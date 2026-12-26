import { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../stores/authStore.js';
import useFriendStore from '../stores/friendStore.js';

function Navbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const nbDemandes = useFriendStore((state) => state.recues.length);
  const fetchRequests = useFriendStore((state) => state.fetchRequests);
  const resetFriends = useFriendStore((state) => state.reset);

  // Recompte les demandes d'amis reçues à chaque changement de page
  useEffect(() => {
    if (user) fetchRequests();
  }, [user, location.pathname, fetchRequests]);

  const handleLogout = () => {
    logout();
    resetFriends();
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
              {nbDemandes > 0 && (
                <span className="ml-1 rounded-full bg-red-500 px-1.5 py-0.5 text-xs font-bold">{nbDemandes}</span>
              )}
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
