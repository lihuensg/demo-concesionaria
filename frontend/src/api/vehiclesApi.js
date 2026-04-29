import apiClient from './apiClient';

export const getVehicles = async (params = {}) => {
  const response = await apiClient.get('/vehicles', { params });
  return response.data;
};

export const getVehicle = async (id) => {
  const response = await apiClient.get(`/vehicles/${id}`);
  return response.data;
};

export const createVehicle = async (data) => {
  const response = await apiClient.post('/vehicles', data);
  return response.data;
};

export const updateVehicle = async (id, data) => {
  const response = await apiClient.put(`/vehicles/${id}`, data);
  return response.data;
};

export const changeVehicleStatus = async (id, status) => {
  const response = await apiClient.patch(`/vehicles/${id}/status`, { status });
  return response.data;
};

export const deleteVehicle = async (id) => {
  const response = await apiClient.delete(`/vehicles/${id}`);
  return response.data;
};

export const getVehicleImages = async (vehicleId) => {
  const response = await apiClient.get(`/vehicles/${vehicleId}/images`);
  return response.data;
};

export const uploadVehicleImage = async (vehicleId, data) => {
  // Manejaremos JSON o FormData dependiendo de lo que reciba el backend. 
  // Por defecto el backend parece recibir { imageUrl: string } si no vimos multer en las rutas.
  const response = await apiClient.post(`/vehicles/${vehicleId}/images`, data);
  return response.data;
};

export const setMainImage = async (imageId) => {
  const response = await apiClient.patch(`/vehicle-images/${imageId}/main`);
  return response.data;
};

export const deleteImage = async (imageId) => {
  const response = await apiClient.delete(`/vehicle-images/${imageId}`);
  return response.data;
};
