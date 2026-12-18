import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/authAPI.js';

const messageErreur = (err) => err.response?.data?.message || 'Impossible de joindre le serveur';

const useAuthStore = create(
  persist(
    (set) => ({
      // État
      user: null,
      token: null,
      loading: false,
      error: null,

      // Actions : renvoient true si ça a réussi
      login: async (username, motDePasse) => {
        set({ loading: true, error: null });
        try {
          const { data } = await authAPI.login({ username, motDePasse });
          set({ user: data.user, token: data.token, loading: false });
          return true;
        } catch (err) {
          set({ error: messageErreur(err), loading: false });
          return false;
        }
      },

      register: async (donnees) => {
        set({ loading: true, error: null });
        try {
          const { data } = await authAPI.register(donnees);
          set({ user: data.user, token: data.token, loading: false });
          return true;
        } catch (err) {
          set({ error: messageErreur(err), loading: false });
          return false;
        }
      },

      logout: () => set({ user: null, token: null, error: null }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage', // clé dans le localStorage
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

export default useAuthStore;
