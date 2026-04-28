import { apiClient } from './apiClient';

export const vehicleImagesApi = {
  getByVehicle(vehicleId) {
    return apiClient.get(`/vehicles/${vehicleId}/images`);
  },
  add(vehicleId, data) {
    return apiClient.post(`/vehicles/${vehicleId}/images`, data);
  },
  setMain(imageId) {
    return apiClient.patch(`/vehicle-images/${imageId}/main`, {});
  },
  updateOrder(imageId, sortOrder) {
    return apiClient.patch(`/vehicle-images/${imageId}/order`, { sortOrder });
  },
  remove(imageId) {
    return apiClient.delete(`/vehicle-images/${imageId}`);
  },
};
