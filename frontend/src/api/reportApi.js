import api from "./axios";

export const getUserOverviewReportApi = async () => {
  const response = await api.get("/reports/overview");
  return response.data;
};