import api from './api';

export const authService = {
  register: async (data) => (await api.post('/auth/register', data)).data,
  login:    async (email, password) => (await api.post('/auth/login', { email, password })).data,
  refresh:  async (refreshToken) => (await api.post('/auth/refresh', { refreshToken })).data,
  logout:   async (refreshToken) => api.post('/auth/logout', { refreshToken }),
  getMe:    async () => (await api.get('/auth/me')).data.user,
};
