import API from './api';

export const analyticsService = {
  getStats: () => API.get('/analytics/stats'),
};
