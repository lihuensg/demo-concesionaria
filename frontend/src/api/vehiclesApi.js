import { apiClient } from './apiClient';

function buildQuery(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value);
    }
  });

  const queryString = query.toString();

  return queryString ? `?${queryString}` : '';
}

export const vehiclesApi = {
  getAll(filters = {}) {
    return apiClient.get(`/vehicles${buildQuery(filters)}`);
  },
  getById(id) {
    return apiClient.get(`/vehicles/${id}`);
  },
  create(data) {
    return apiClient.post('/vehicles', data);
  },
  update(id, data) {
    return apiClient.put(`/vehicles/${id}`, data);
  },
  updateStatus(id, status) {
    return apiClient.patch(`/vehicles/${id}/status`, { status });
  },
  remove(id) {
    return apiClient.delete(`/vehicles/${id}`);
  },
};
