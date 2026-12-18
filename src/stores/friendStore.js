import { create } from 'zustand';
import { friendAPI } from '../services/friendAPI.js';

const messageErreur = (err) => err.response?.data?.message || 'Impossible de joindre le serveur';

const useFriendStore = create((set) => ({
  // État
  friends: [],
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

  searchUsers: async (q) => {
    set({ searching: true, error: null });
    try {
      const { data } = await friendAPI.search(q);
      set({ results: data, searching: false });
    } catch (err) {
      set({ error: messageErreur(err), searching: false });
    }
  },

  addFriend: async (userId) => {
    set({ error: null });
    try {
      const { data } = await friendAPI.add(userId);
      set((state) => ({
        friends: [...state.friends, data].sort((a, b) => a.username.localeCompare(b.username)),
        results: state.results.map((u) => (u.id === userId ? { ...u, estAmi: true } : u)),
      }));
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
        results: state.results.map((u) => (u.id === id ? { ...u, estAmi: false } : u)),
      }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  clearResults: () => set({ results: [], error: null }),
}));

export default useFriendStore;
