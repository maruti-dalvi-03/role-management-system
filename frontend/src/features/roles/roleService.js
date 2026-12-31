
import {
  getRolesApi,
  getRoleByIdApi,
  createRoleApi,
  updateRoleApi,
  deleteRoleApi,
} from "../../api/roleApi";

export const getRoles = async () => {
  const response = await getRolesApi();
  return response.data;
};

export const getRoleById = async (id) => {
  const response = await getRoleByIdApi(id);
  return response.data;
};

export const createRole = async (roleData) => {
  return await createRoleApi(roleData);
};

export const updateRole = async (id, roleData) => {
  return await updateRoleApi(id, roleData);
};

export const deleteRole = async (id) => {
  return await deleteRoleApi(id);
};
