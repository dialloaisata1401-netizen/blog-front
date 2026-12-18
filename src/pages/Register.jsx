import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore.js';
import FormField from '../components/FormField.jsx';

function Register() {
  const [form, setForm] = useState({ nomComplet: '', username: '', motDePasse: '' });
  const { register, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    clearError();
  }, [clearError]);

  const update = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(form);
    if (ok) navigate('/');
  };

  return (
    <div className="mx-auto mt-12 max-w-sm rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Inscription</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Nom complet" value={form.nomComplet} onChange={update('nomComplet')} required />
        <FormField label="Nom d'utilisateur" value={form.username} onChange={update('username')} required />
        <FormField
          label="Mot de passe (6 caractères minimum)"
          type="password"
          value={form.motDePasse}
          onChange={update('motDePasse')}
          minLength={6}
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          disabled={loading}
          className="w-full rounded bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Création...' : "S'inscrire"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Déjà inscrit ?{' '}
        <Link to="/login" className="text-indigo-600 underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}

export default Register;
