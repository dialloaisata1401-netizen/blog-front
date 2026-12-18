import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore.js';
import FormField from '../components/FormField.jsx';

function Login() {
  const [username, setUsername] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const { login, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  // Efface l'ancienne erreur en arrivant sur la page
  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(username, motDePasse);
    if (ok) navigate('/');
  };

  return (
    <div className="mx-auto mt-12 max-w-sm rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Connexion</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Nom d'utilisateur" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <FormField
          label="Mot de passe"
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          disabled={loading}
          className="w-full rounded bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Pas de compte ?{' '}
        <Link to="/register" className="text-indigo-600 underline">
          S'inscrire
        </Link>
      </p>
    </div>
  );
}

export default Login;
