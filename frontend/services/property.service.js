import api from './api';

export const propertyService = {
  getAll:     async (params = {}) => (await api.get('/properties', { params })).data,
  getById:    async (id) => (await api.get(`/properties/${id}`)).data.data,
  getSimilar: async (id) => (await api.get(`/properties/${id}/similar`)).data.data,
  getMine:    async () => (await api.get('/properties/my')).data.data,
  create:     async (formData) => (await api.post('/properties', formData, { headers:{'Content-Type':'multipart/form-data'} })).data.data,
  update:     async (id, formData) => (await api.put(`/properties/${id}`, formData, { headers:{'Content-Type':'multipart/form-data'} })).data.data,
  delete:     async (id) => api.delete(`/properties/${id}`),
};
