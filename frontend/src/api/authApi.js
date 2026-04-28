import { apiClient } from './apiClient';

export const authApi = {
  login(credentials) {
    return apiClient.post('/auth/login', credentials, { auth: false });
  },
  me() {
    return apiClient.get('/auth/me');
  },
  logout() {
    return apiClient.post('/auth/logout', {});
  },
};
