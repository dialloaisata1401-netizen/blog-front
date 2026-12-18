import axios from 'axios';
import useAuthStore from '../stores/authStore.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 30000, // l'API gratuite peut mettre ~1 minute à se réveiller
  headers: { 'Content-Type': 'application/json' },
});

// Ajoute automatiquement le token à chaque requête
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si le token n'est plus valide (expiré, base réinitialisée...), on déconnecte l'utilisateur.
// ProtectedRoute le renvoie alors vers la page de connexion.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const estRouteAuth = error.config?.url?.startsWith('/auth/');
    if (error.response?.status === 401 && !estRouteAuth) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default api;
