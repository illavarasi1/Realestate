import api from './api';

export const inquiryService = {
  send:          async (data) => (await api.post('/inquiries', data)).data,
  getMySent:     async () => (await api.get('/inquiries/my')).data.data,
  getReceived:   async () => (await api.get('/inquiries/received')).data.data,
  updateStatus:  async (id, status) => (await api.patch(`/inquiries/${id}/status`, { status })).data.data,
};
