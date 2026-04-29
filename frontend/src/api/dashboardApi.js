import apiClient from './apiClient';

export const getDashboardSummary = async () => {
  const response = await apiClient.get('/dashboard/summary');
  return response.data;
};

export const getSalesByWeek = async () => {
  const response = await apiClient.get('/dashboard/sales-by-week');
  return response.data;
};

export const getRecentLeads = async (limit = 3) => {
  const response = await apiClient.get(`/dashboard/recent-leads?limit=${limit}`);
  return response.data;
};
