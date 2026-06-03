import axiosInstance from './axiosInstance';

export const routeApi = {
  getAll: () => axiosInstance.get('/routes'),
  getById: (id) => axiosInstance.get(`/routes/${id}`),
  create: (data) => axiosInstance.post('/routes', data),
  update: (id, data) => axiosInstance.put(`/routes/${id}`, data),
  delete: (id) => axiosInstance.delete(`/routes/${id}`),
  getClients: (id) => axiosInstance.get(`/routes/${id}/clients`)
};
