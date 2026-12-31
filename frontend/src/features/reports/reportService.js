import { getUserOverviewReportApi } from "../../api/reportApi";

export const getUserOverviewReport = async () => {
  const response = await getUserOverviewReportApi();
  return response.data;
};