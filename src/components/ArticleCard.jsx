import { useState } from 'react';
import { Link } from 'react-router-dom';
import useCommentStore from '../stores/commentStore.js';
import CommentSection from './CommentSection.jsx';
import { formatDate } from '../utils/formatDate.js';

function ArticleCard({ article, isMine, onDelete }) {
  const [commentairesOuverts, setCommentairesOuverts] = useState(false);
  // Une fois les commentaires chargés, on affiche le vrai nombre
  const liste = useCommentStore((state) => state.commentaires[article.id]);
  const nombre = liste ? liste.length : article.nbCommentaires;

  return (
    <article className="rounded-lg bg-white p-5 shadow">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold">{article.titre}</h2>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${
            article.estPublic ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
          }`}
        >
          {article.estPublic ? 'Public' : 'Privé'}
        </span>
      </div>

      <p className="mt-1 text-sm text-gray-500">
        {isMine ? 'Par moi' : `Par ${article.auteurNom} (@${article.auteurUsername})`} · {formatDate(article.creeLe)}
      </p>

      <p className="mt-3 whitespace-pre-line text-gray-700">{article.contenu}</p>

      <div className="mt-4 flex gap-4 text-sm">
        <button onClick={() => setCommentairesOuverts(!commentairesOuverts)} className="text-gray-600 hover:underline">
          💬 Commentaires ({nombre})
        </button>
        {isMine && (
          <>
            <Link to={`/articles/${article.id}/edit`} className="text-indigo-600 hover:underline">
              Modifier
            </Link>
            <button onClick={() => onDelete(article.id)} className="text-red-600 hover:underline">
              Supprimer
            </button>
          </>
        )}
      </div>

      {commentairesOuverts && <CommentSection articleId={article.id} />}
    </article>
  );
}

export default ArticleCard;
