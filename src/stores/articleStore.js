import { create } from 'zustand';
import { articleAPI } from '../services/articleAPI.js';

const messageErreur = (err) => err.response?.data?.message || 'Impossible de joindre le serveur';

const useArticleStore = create((set) => ({
  // État
  articles: [],
  loading: false,
  error: null,

  // Actions
  fetchArticles: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await articleAPI.getAll();
      set({ articles: data, loading: false });
    } catch (err) {
      set({ error: messageErreur(err), loading: false });
    }
  },

  createArticle: async (donnees) => {
    set({ loading: true, error: null });
    try {
      const { data } = await articleAPI.create(donnees);
      set((state) => ({ articles: [data, ...state.articles], loading: false }));
      return true;
    } catch (err) {
      set({ error: messageErreur(err), loading: false });
      return false;
    }
  },

  updateArticle: async (id, donnees) => {
    set({ loading: true, error: null });
    try {
      const { data } = await articleAPI.update(id, donnees);
      set((state) => ({
        articles: state.articles.map((a) => (a.id === data.id ? data : a)),
        loading: false,
      }));
      return true;
    } catch (err) {
      set({ error: messageErreur(err), loading: false });
      return false;
    }
  },

  deleteArticle: async (id) => {
    set({ error: null });
    try {
      await articleAPI.delete(id);
      set((state) => ({ articles: state.articles.filter((a) => a.id !== id) }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },

  clearError: () => set({ error: null }),
}));

export default useArticleStore;
