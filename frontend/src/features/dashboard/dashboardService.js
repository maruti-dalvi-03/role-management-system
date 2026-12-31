import { getDashboardStatsApi } from "../../api/dashboardApi";

export const getDashboardStats = async () => {
  const response = await getDashboardStatsApi();
  return response.data;
};