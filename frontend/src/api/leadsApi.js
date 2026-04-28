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

export const leadsApi = {
  getAll(filters = {}) {
    return apiClient.get(`/leads${buildQuery(filters)}`);
  },
  getById(id) {
    return apiClient.get(`/leads/${id}`);
  },
  create(data) {
    return apiClient.post('/leads', data);
  },
  update(id, data) {
    return apiClient.put(`/leads/${id}`, data);
  },
  updateStatus(id, status) {
    return apiClient.patch(`/leads/${id}/status`, { status });
  },
  remove(id) {
    return apiClient.delete(`/leads/${id}`);
  },
};
