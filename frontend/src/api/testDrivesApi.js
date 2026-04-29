import apiClient from './apiClient';

export const getTestDrives = async (params = {}) => {
  const response = await apiClient.get('/test-drives', { params });
  return response.data;
};

export const getTestDrive = async (id) => {
  const response = await apiClient.get(`/test-drives/${id}`);
  return response.data;
};

export const createTestDrive = async (data) => {
  const response = await apiClient.post('/test-drives', data);
  return response.data;
};

export const updateTestDrive = async (id, data) => {
  const response = await apiClient.put(`/test-drives/${id}`, data);
  return response.data;
};

export const changeTestDriveStatus = async (id, status) => {
  const response = await apiClient.patch(`/test-drives/${id}/status`, { status });
  return response.data;
};

export const deleteTestDrive = async (id) => {
  const response = await apiClient.delete(`/test-drives/${id}`);
  return response.data;
};
