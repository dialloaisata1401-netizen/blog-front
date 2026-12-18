import { useEffect, useState } from 'react';
import useAuthStore from '../stores/authStore.js';
import useCommentStore from '../stores/commentStore.js';
import { formatDateHeure } from '../utils/formatDate.js';

function CommentSection({ articleId }) {
  const user = useAuthStore((state) => state.user);
  const { commentaires, loading, error, fetchComments, addComment, deleteComment } = useCommentStore();
  const [texte, setTexte] = useState('');

  const liste = commentaires[articleId];

  useEffect(() => {
    fetchComments(articleId);
  }, [articleId, fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await addComment(articleId, texte);
    if (ok) setTexte('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Supprimer ce commentaire ?')) deleteComment(articleId, id);
  };

  return (
    <div className="mt-4 border-t pt-4">
      {loading && !liste && <p className="text-sm text-gray-500">Chargement...</p>}
      {liste?.length === 0 && <p className="text-sm text-gray-500">Aucun commentaire pour le moment.</p>}

      <ul className="space-y-3">
        {liste?.map((c) => (
          <li key={c.id} className="rounded bg-gray-50 p-3 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">
                {c.auteurId === user.id ? 'Moi' : c.auteurNom}{' '}
                <span className="font-normal text-gray-500">· {formatDateHeure(c.creeLe)}</span>
              </span>
              {c.auteurId === user.id && (
                <button onClick={() => handleDelete(c.id)} className="text-red-600 hover:underline">
                  Supprimer
                </button>
              )}
            </div>
            <p className="mt-1 whitespace-pre-line text-gray-700">{c.contenu}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Écrire un commentaire..."
          maxLength={1000}
          required
          className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
        <button className="rounded bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-700">Commenter</button>
      </form>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export default CommentSection;
