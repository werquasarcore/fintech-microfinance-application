import axiosInstance from './axiosInstance';

export const loanApi = {
  getAll: () => axiosInstance.get('/loans'),
  getById: (id) => axiosInstance.get(`/loans/${id}`),
  getByClient: (clientId) => axiosInstance.get(`/loans/client/${clientId}`),
  create: (data) => axiosInstance.post('/loans', data),
  update: (id, data) => axiosInstance.put(`/loans/${id}`, data),
  getStatus: (id) => axiosInstance.get(`/loans/${id}/status`)
};
