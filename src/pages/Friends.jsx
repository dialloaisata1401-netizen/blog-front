import { useEffect, useState } from 'react';
import useFriendStore from '../stores/friendStore.js';

function Friends() {
  const [recherche, setRecherche] = useState('');
  const [aRecherche, setARecherche] = useState(false);
  const {
    friends,
    recues,
    envoyees,
    results,
    loading,
    searching,
    error,
    fetchFriends,
    fetchRequests,
    searchUsers,
    sendRequest,
    acceptRequest,
    refuseRequest,
    cancelRequest,
    removeFriend,
    clearResults,
  } = useFriendStore();

  useEffect(() => {
    clearResults();
    fetchFriends();
    fetchRequests();
  }, [fetchFriends, fetchRequests, clearResults]);

  const handleSearch = async (e) => {
    e.preventDefault();
    await searchUsers(recherche);
    setARecherche(true);
  };

  const handleRemove = (ami) => {
    if (window.confirm(`Retirer @${ami.username} de tes amis ?`)) removeFriend(ami.id);
  };

  // Ce qu'on affiche à droite d'un résultat de recherche, selon la relation
  const actionPour = (u) => {
    if (u.relation === 'ami') return <span className="text-sm text-green-700">Déjà ami</span>;
    if (u.relation === 'envoyee') return <span className="text-sm text-gray-500">Demande envoyée</span>;
    if (u.relation === 'recue')
      return <span className="text-sm text-indigo-600">T'a envoyé une demande (voir plus bas)</span>;
    return (
      <button
        onClick={() => sendRequest(u.id)}
        className="rounded bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-700"
      >
        Envoyer une demande
      </button>
    );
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
              {actionPour(u)}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-3 text-xl font-bold">Demandes reçues ({recues.length})</h2>
        {recues.length === 0 && <p className="text-gray-500">Aucune demande en attente.</p>}
        <ul className="divide-y">
          {recues.map((r) => (
            <li key={r.id} className="flex items-center justify-between py-2">
              <span>
                {r.user.nomComplet} <span className="text-sm text-gray-500">@{r.user.username}</span>
              </span>
              <span className="flex gap-3 text-sm">
                <button
                  onClick={() => acceptRequest(r.id)}
                  className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
                >
                  Accepter
                </button>
                <button onClick={() => refuseRequest(r.id)} className="text-red-600 hover:underline">
                  Refuser
                </button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {envoyees.length > 0 && (
        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-3 text-xl font-bold">Demandes envoyées ({envoyees.length})</h2>
          <ul className="divide-y">
            {envoyees.map((r) => (
              <li key={r.id} className="flex items-center justify-between py-2">
                <span>
                  {r.user.nomComplet} <span className="text-sm text-gray-500">@{r.user.username}</span>
                  <span className="ml-2 text-sm text-gray-500">en attente de réponse</span>
                </span>
                <button onClick={() => cancelRequest(r.id)} className="text-sm text-red-600 hover:underline">
                  Annuler
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-3 text-xl font-bold">Mes amis ({friends.length})</h2>
        {loading && <p className="text-gray-500">Chargement...</p>}
        {!loading && friends.length === 0 && (
          <p className="text-gray-500">Tu n'as pas encore d'amis. Envoie une demande avec la recherche ci-dessus.</p>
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
