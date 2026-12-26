import api from './api.js';

export const friendAPI = {
  search: (q) => api.get('/users/search', { params: { q } }),
  getAll: () => api.get('/friends'),
  remove: (id) => api.delete(`/friends/${id}`),
  getRequests: () => api.get('/friends/requests'),
  sendRequest: (userId) => api.post('/friends/requests', { userId }),
  acceptRequest: (id) => api.post(`/friends/requests/${id}/accept`),
  deleteRequest: (id) => api.delete(`/friends/requests/${id}`), // refuser ou annuler
};
