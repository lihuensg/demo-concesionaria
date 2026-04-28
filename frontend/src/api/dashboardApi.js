import { apiClient } from './apiClient';

export const dashboardApi = {
  getSummary() {
    return apiClient.get('/dashboard/summary');
  },
  getSalesByWeek() {
    return apiClient.get('/dashboard/sales-by-week');
  },
  getRecentLeads(limit = 3) {
    return apiClient.get(`/dashboard/recent-leads?limit=${limit}`);
  },
};
