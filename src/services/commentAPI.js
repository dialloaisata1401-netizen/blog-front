import api from './api.js';

export const commentAPI = {
  getByArticle: (articleId) => api.get(`/articles/${articleId}/comments`),
  create: (articleId, contenu) => api.post(`/articles/${articleId}/comments`, { contenu }),
  delete: (id) => api.delete(`/comments/${id}`),
};
