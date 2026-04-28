import { apiClient } from './apiClient';

export const settingsApi = {
  get() {
    return apiClient.get('/settings');
  },
  update(data) {
    return apiClient.put('/settings', data);
  },
};
