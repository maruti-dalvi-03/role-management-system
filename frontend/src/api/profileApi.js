
import api from "./axios";

export const getMyProfileApi = async () => {
  const response = await api.get("/profile/me");
  return response.data;
};

export const updateMyProfileApi = async (profileData) => {
  const response = await api.put("/profile/me", profileData);
  return response.data;
};
