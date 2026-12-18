import { create } from 'zustand';
import { commentAPI } from '../services/commentAPI.js';

const messageErreur = (err) => err.response?.data?.message || 'Impossible de joindre le serveur';

const useCommentStore = create((set) => ({
  // État : les commentaires sont rangés par id d'article  { 12: [ ... ], 15: [ ... ] }
  commentaires: {},
  loading: false,
  error: null,

  // Actions
  fetchComments: async (articleId) => {
    set({ loading: true, error: null });
    try {
      const { data } = await commentAPI.getByArticle(articleId);
      set((state) => ({ commentaires: { ...state.commentaires, [articleId]: data }, loading: false }));
    } catch (err) {
      set({ error: messageErreur(err), loading: false });
    }
  },

  addComment: async (articleId, contenu) => {
    set({ error: null });
    try {
      const { data } = await commentAPI.create(articleId, contenu);
      set((state) => ({
        commentaires: { ...state.commentaires, [articleId]: [...(state.commentaires[articleId] ?? []), data] },
      }));
      return true;
    } catch (err) {
      set({ error: messageErreur(err) });
      return false;
    }
  },

  deleteComment: async (articleId, commentId) => {
    set({ error: null });
    try {
      await commentAPI.delete(commentId);
      set((state) => ({
        commentaires: {
          ...state.commentaires,
          [articleId]: state.commentaires[articleId].filter((c) => c.id !== commentId),
        },
      }));
    } catch (err) {
      set({ error: messageErreur(err) });
    }
  },
}));

export default useCommentStore;
