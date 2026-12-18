import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../stores/authStore.js';
import useArticleStore from '../stores/articleStore.js';
import ArticleCard from '../components/ArticleCard.jsx';

function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const { articles, loading, error, fetchArticles, deleteArticle } = useArticleStore();
  const [filtre, setFiltre] = useState('tous'); // 'tous' | 'miens'

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleDelete = (id) => {
    if (window.confirm('Supprimer cet article ?')) deleteArticle(id);
  };

  const affiches = filtre === 'miens' ? articles.filter((a) => a.auteurId === user.id) : articles;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Bonjour {user.nomComplet} 👋</h1>
        <Link to="/articles/new" className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
          Nouvel article
        </Link>
      </div>

      <div className="mb-4 flex gap-2 text-sm">
        {[
          ['tous', 'Tous les articles'],
          ['miens', 'Mes articles'],
        ].map(([valeur, label]) => (
          <button
            key={valeur}
            onClick={() => setFiltre(valeur)}
            className={`rounded-full px-3 py-1 ${
              filtre === valeur ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      {loading && <p className="text-gray-500">Chargement...</p>}
      {!loading && affiches.length === 0 && (
        <p className="rounded-lg bg-white p-6 text-center text-gray-500 shadow">
          Aucun article pour le moment. Écris le premier !
        </p>
      )}

      <div className="space-y-4">
        {affiches.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            isMine={article.auteurId === user.id}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
