import api from './api.js';

export const friendAPI = {
  search: (q) => api.get('/users/search', { params: { q } }),
  getAll: () => api.get('/friends'),
  add: (userId) => api.post('/friends', { userId }),
  remove: (id) => api.delete(`/friends/${id}`),
};
