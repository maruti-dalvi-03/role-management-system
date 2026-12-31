
import {
  getMyProfileApi,
  updateMyProfileApi,
} from "../../api/profileApi";

export const getMyProfile = async () => {
  const response = await getMyProfileApi();
  return response.data;
};

export const updateMyProfile = async (profileData) => {
  const response = await updateMyProfileApi(profileData);
  return response.data;
};
