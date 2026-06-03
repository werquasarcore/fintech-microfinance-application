import axiosInstance from './axiosInstance';

export const reportApi = {
  getDashboardSummary: () => axiosInstance.get('/reports/dashboard-summary'),
  getRoutesSummary: () => axiosInstance.get('/reports/routes-summary'),
  getClientsByRoute: (routeId, start, end) => axiosInstance.get('/reports/clients-by-route', {
    params: { routeId, start, end }
  }),
  getClientDetail: (routeId, clientId) => axiosInstance.get('/reports/client-detail', {
    params: { routeId, clientId }
  }),
  getCollections: (routeId, clientId, type, start, end) => axiosInstance.get('/reports/collections', {
    params: { routeId, clientId, type, start, end }
  })
};
