import { apiClient } from './apiClient';

export const salesApi = {
  getAll() {
    return apiClient.get('/sales');
  },
  getById(id) {
    return apiClient.get(`/sales/${id}`);
  },
  create(data) {
    return apiClient.post('/sales', data);
  },
};
