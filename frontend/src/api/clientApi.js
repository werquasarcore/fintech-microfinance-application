import axiosInstance from './axiosInstance';

export const clientApi = {
  getAll: () => axiosInstance.get('/clients'),
  getById: (id) => axiosInstance.get(`/clients/${id}`),
  create: (formData) => axiosInstance.post('/clients', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  update: (id, data) => axiosInstance.put(`/clients/${id}`, data),
  delete: (id) => axiosInstance.delete(`/clients/${id}`),
  getKycUrl: (id, type) => {
    const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:8080';
    return `${API_URL}/api/clients/${id}/kyc/${type}`;
  }
};
