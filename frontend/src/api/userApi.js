import api from "./axios";

export const getUsersApi = async (params = {}) => {
  const response = await api.get("/users", { params });
  return response.data;
};

export const getUserByIdApi = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const createUserApi = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

export const updateUserApi = async (id, userData) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

export const deactivateUserApi = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

export const getUserRoleOptionsApi = async () => {
  const response = await api.get("/users/filter-options/roles");
  return response.data;
};
