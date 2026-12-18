import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useArticleStore from '../stores/articleStore.js';
import { articleAPI } from '../services/articleAPI.js';
import FormField from '../components/FormField.jsx';

// Sert à la création (/articles/new) et à la modification (/articles/:id/edit)
function ArticleForm() {
  const { id } = useParams();
  const modeEdition = Boolean(id);
  const navigate = useNavigate();
  const { createArticle, updateArticle, loading, error, clearError } = useArticleStore();

  const [form, setForm] = useState({ titre: '', contenu: '', estPublic: false });
  const [chargement, setChargement] = useState(modeEdition);
  const [erreurChargement, setErreurChargement] = useState('');

  useEffect(() => {
    clearError();
    if (!modeEdition) return;
    articleAPI
      .getById(id)
      .then(({ data }) => setForm({ titre: data.titre, contenu: data.contenu, estPublic: data.estPublic }))
      .catch(() => setErreurChargement('Article introuvable'))
      .finally(() => setChargement(false));
  }, [id, modeEdition, clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = modeEdition ? await updateArticle(id, form) : await createArticle(form);
    if (ok) navigate('/');
  };

  if (chargement) return <p className="text-gray-500">Chargement...</p>;
  if (erreurChargement) return <p className="text-red-600">{erreurChargement}</p>;

  return (
    <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">{modeEdition ? "Modifier l'article" : 'Nouvel article'}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Titre" value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} required />

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Contenu</span>
          <textarea
            value={form.contenu}
            onChange={(e) => setForm({ ...form, contenu: e.target.value })}
            rows={8}
            required
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.estPublic}
            onChange={(e) => setForm({ ...form, estPublic: e.target.checked })}
          />
          Article public (visible par mes amis)
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex items-center gap-4">
          <button
            disabled={loading}
            className="rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <Link to="/" className="text-sm text-gray-600 hover:underline">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  );
}

export default ArticleForm;
