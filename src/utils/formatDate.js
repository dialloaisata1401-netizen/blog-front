// Les dates arrivent de l'API au format ISO, par exemple "2026-12-17T12:05:55.000Z"
export const formatDate = (date) => (date ? new Date(date).toLocaleDateString('fr-FR') : '');

export const formatDateHeure = (date) =>
  date ? new Date(date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '';
