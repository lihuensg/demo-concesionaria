import { apiClient } from './apiClient';

export const notificationsApi = {
  getLatest() {
    return apiClient.get('/notifications/latest');
  },
  getAll() {
    return apiClient.get('/notifications');
  },
  markAsRead(id) {
    return apiClient.patch(`/notifications/${id}/read`, {});
  },
  markAllAsRead() {
    return apiClient.patch('/notifications/read-all', {});
  },
};
