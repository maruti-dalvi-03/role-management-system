
import { loginApi, getCurrentUserApi } from "../../api/authApi";

export const loginUser = async (credentials) => {
  const response = await loginApi(credentials);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await getCurrentUserApi();
  return response.data.user;
};
