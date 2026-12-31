import {
  getUsersApi,
  getUserByIdApi,
  createUserApi,
  updateUserApi,
  deactivateUserApi,
  getUserRoleOptionsApi,
} from "../../api/userApi";

export const getUsers = async (params) => {
  const response = await getUsersApi(params);
  return response.data;
};

export const getUserById = async (id) => {
  return await getUserByIdApi(id);
};

export const createUser = async (userData) => {
  return await createUserApi(userData);
};

export const updateUser = async (id, userData) => {
  return await updateUserApi(id, userData);
};

export const deactivateUser = async (id) => {
  return await deactivateUserApi(id);
};

export const getUserRoleOptions = async () => {
  const response = await getUserRoleOptionsApi();
  return response.data;
};
