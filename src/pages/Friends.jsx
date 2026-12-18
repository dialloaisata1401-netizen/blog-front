import { useEffect, useState } from 'react';
import useFriendStore from '../stores/friendStore.js';

function Friends() {
  const [recherche, setRecherche] = useState('');
  const [aRecherche, setARecherche] = useState(false);
  const { friends, results, loading, searching, error, fetchFriends, searchUsers, addFriend, removeFriend, clearResults } =
    useFriendStore();

  useEffect(() => {
    clearResults();
    fetchFriends();
  }, [fetchFriends, clearResults]);

  const handleSearch = async (e) => {
    e.preventDefault();
    await searchUsers(recherche);
    setARecherche(true);
  };

  const handleRemove = (ami) => {
    if (window.confirm(`Retirer @${ami.username} de tes amis ?`)) removeFriend(ami.id);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-lg bg-white p-6 shadow">
        <h1 className="mb-3 text-xl font-bold">Ajouter un ami</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher par nom d'utilisateur (2 lettres minimum)"
            minLength={2}
            required
            className="flex-1 rounded border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
          />
          <button
            disabled={searching}
            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {searching ? '...' : 'Rechercher'}
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        {aRecherche && !searching && results.length === 0 && (
          <p className="mt-3 text-sm text-gray-500">Aucun utilisateur trouvé.</p>
        )}

        <ul className="mt-3 divide-y">
          {results.map((u) => (
            <li key={u.id} className="flex items-center justify-between py-2">
              <span>
                {u.nomComplet} <span className="text-sm text-gray-500">@{u.username}</span>
              </span>
              {u.estAmi ? (
                <span className="text-sm text-green-700">✓ Déjà ami</span>
              ) : (
                <button
                  onClick={() => addFriend(u.id)}
                  className="rounded bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700"
                >
                  Ajouter
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-3 text-xl font-bold">Mes amis ({friends.length})</h2>
        {loading && <p className="text-gray-500">Chargement...</p>}
        {!loading && friends.length === 0 && (
          <p className="text-gray-500">Tu n'as pas encore d'amis. Utilise la recherche ci-dessus.</p>
        )}
        <ul className="divide-y">
          {friends.map((f) => (
            <li key={f.id} className="flex items-center justify-between py-2">
              <span>
                {f.nomComplet} <span className="text-sm text-gray-500">@{f.username}</span>
              </span>
              <button onClick={() => handleRemove(f)} className="text-sm text-red-600 hover:underline">
                Retirer
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Friends;
