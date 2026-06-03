import axiosInstance from './axiosInstance';

export const collectionApi = {
  getAll: () => axiosInstance.get('/collections'),
  create: (data) => axiosInstance.post('/collections', data),
  getByLoan: (loanId) => axiosInstance.get(`/collections/loan/${loanId}`),
  getToday: () => axiosInstance.get('/collections/today')
};
