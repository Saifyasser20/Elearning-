import API from './api';

export const authService = {
  login: (data) => API.post('/users/login', data),
  register: (data) => API.post('/users', data),
  logout: () => API.post('/users/logout'),
};
