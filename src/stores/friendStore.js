import { create } from 'zustand';
import { friendAPI } from '../services/friendAPI.js';

const messageErreur = (err) => err.response?.data?.message || 'Impossible de joindre le serveur';

// Change la relation d'un utilisateur dans les résultats de recherche
const majRelation = (results, userId, relation) =>
  results.map((u) => (u.id === userId ? { ...u, relation } : u));

const useFriendStore = create((set) => ({
  // État
  friends: [],
  recues: [], // demandes reçues, à accepter ou refuser
  envoyees: [], // demandes envoyées, en attente
  results: [],
  loading: false,
  searching: false,
  error: null,

  // Actions
  fetchFriends: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await friendAPI.getAll();
      set({ friends: data, loading: false });
    } catch (err) {
      set({ error: messageErreur(err), loading: false });
    }
  },

  fetchRequests: async () => {
    try {
      const { data } = await friendAPI.getRequests();
      set({ recues: data.recues, envoyees: data.envoyees });
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  searchUsers: async (q) => {
    set({ searching: true, error: null });
    try {
      const { data } = await friendAPI.search(q);
      set({ results: data, searching: false });
    } catch (err) {
      set({ error: messageErreur(err), searching: false });
    }
  },

  // Envoyer une demande : l'autre personne doit l'accepter avant que vous soyez amis
  sendRequest: async (userId) => {
    set({ error: null });
    try {
      const { data } = await friendAPI.sendRequest(userId);
      set((state) => ({
        envoyees: [data, ...state.envoyees],
        results: majRelation(state.results, userId, 'envoyee'),
      }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  acceptRequest: async (id) => {
    set({ error: null });
    try {
      const { data: ami } = await friendAPI.acceptRequest(id);
      set((state) => ({
        recues: state.recues.filter((r) => r.id !== id),
        friends: [...state.friends, ami].sort((a, b) => a.username.localeCompare(b.username)),
        results: majRelation(state.results, ami.id, 'ami'),
      }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  // Refuser une demande reçue
  refuseRequest: async (id) => {
    set({ error: null });
    try {
      await friendAPI.deleteRequest(id);
      set((state) => {
        const demande = state.recues.find((r) => r.id === id);
        return {
          recues: state.recues.filter((r) => r.id !== id),
          results: demande ? majRelation(state.results, demande.user.id, 'aucune') : state.results,
        };
      });
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  // Annuler une demande envoyée
  cancelRequest: async (id) => {
    set({ error: null });
    try {
      await friendAPI.deleteRequest(id);
      set((state) => {
        const demande = state.envoyees.find((r) => r.id === id);
        return {
          envoyees: state.envoyees.filter((r) => r.id !== id),
          results: demande ? majRelation(state.results, demande.user.id, 'aucune') : state.results,
        };
      });
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  removeFriend: async (id) => {
    set({ error: null });
    try {
      await friendAPI.remove(id);
      set((state) => ({
        friends: state.friends.filter((f) => f.id !== id),
        results: majRelation(state.results, id, 'aucune'),
      }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  clearResults: () => set({ results: [], error: null }),

  // Vide les données (à la déconnexion)
  reset: () => set({ friends: [], recues: [], envoyees: [], results: [], error: null }),
}));

export default useFriendStore;
