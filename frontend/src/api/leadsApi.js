import apiClient from './apiClient';

export const getLeads = async (params = {}) => {
  const response = await apiClient.get('/leads', { params });
  return response.data;
};

export const getLead = async (id) => {
  const response = await apiClient.get(`/leads/${id}`);
  return response.data;
};

export const createLead = async (data) => {
  const response = await apiClient.post('/leads', data);
  return response.data;
};

export const updateLead = async (id, data) => {
  const response = await apiClient.put(`/leads/${id}`, data);
  return response.data;
};

export const changeLeadStatus = async (id, status) => {
  const response = await apiClient.patch(`/leads/${id}/status`, { status });
  return response.data;
};

export const deleteLead = async (id) => {
  const response = await apiClient.delete(`/leads/${id}`);
  return response.data;
};
