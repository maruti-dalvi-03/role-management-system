
import { useCallback, useEffect, useState } from "react";
import {
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  Users,
  RefreshCw,
} from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import { getRoles, deleteRole } from "../../features/roles/roleService";
import { useAuth } from "../../features/auth/authHooks";
import AddRoleModal from "./AddRoleModal";
import { createRole } from "../../features/roles/roleService";
import EditRoleModal from "./EditRoleModal";
import { updateRole } from "../../features/roles/roleService";

function Roles() {
  const { user } = useAuth();

  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
const [submitting, setSubmitting] = useState(false);
const [isEditModalOpen, setIsEditModalOpen] = useState(false);
const [selectedRole, setSelectedRole] = useState(null);

  const canCreate = user?.role?.permissions?.roles?.create === true;
  const canEdit = user?.role?.permissions?.roles?.edit === true;
  const canDelete = user?.role?.permissions?.roles?.delete === true;

  const fetchRoles = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getRoles();
      setRoles(response.roles || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load roles."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  const handleDelete = async (role) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the "${role.name}" role?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccessMessage("");

      await deleteRole(role._id);

      setSuccessMessage(`${role.name} role deleted successfully.`);
      await fetchRoles();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete role."
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

//   create role handler
const handleCreateRole = async (formData) => {
  try {
    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    await createRole(formData);

    setIsAddModalOpen(false);
    setSuccessMessage("Role created successfully.");

    await fetchRoles();
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to create role."
    );
  } finally {
    setSubmitting(false);
  }
};


// edit role handler
const handleEditRole = async (formData) => {
  try {
    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    await updateRole(selectedRole._id, formData);

    setIsEditModalOpen(false);
    setSelectedRole(null);

    setSuccessMessage("Role updated successfully.");

    await fetchRoles();
  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to update role."
    );
  } finally {
    setSubmitting(false);
  }
};

  return (
   <MainLayout>
  <div className="space-y-6">
    <PageHeader
      title="Role Management"
      description="Manage roles and configure access permissions."
    />

    {/* Header section */}
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-500/10">
          <ShieldCheck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </div>

        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-slate-100">
            System Roles
          </h2>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            {roles.length} roles configured in your system
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={fetchRoles}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <RefreshCw size={16} />
          Refresh
        </button>

        {canCreate && (
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Add Role
          </button>
        )}
      </div>
    </div>

    {/* Success message */}
    {successMessage && (
      <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
        {successMessage}
      </div>
    )}

    {/* Error message */}
    {error && (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
        {error}
      </div>
    )}

    {/* Roles table */}
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="border-b border-gray-100 px-5 py-4 dark:border-slate-700">
        <h3 className="font-semibold text-gray-900 dark:text-slate-100">
          All Roles
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
          View and manage role configurations.
        </p>
      </div>

      {loading ? (
        <div className="space-y-4 p-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-slate-700"
            />
          ))}
        </div>
      ) : roles.length === 0 ? (
        <div className="p-12 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-gray-300 dark:text-slate-600" />

          <p className="mt-3 font-medium text-gray-900 dark:text-slate-100">
            No roles found
          </p>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            Create a role to get started.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Assigned Users</th>
                <th className="px-6 py-4 font-semibold">Created</th>
                <th className="px-6 py-4 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
              {roles.map((item) => (
                <tr
                  key={item._id}
                  className="transition hover:bg-gray-50/70 dark:hover:bg-slate-700/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-2 dark:bg-blue-500/10">
                        <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>

                      <div>
                        <p className="font-medium text-gray-900 dark:text-slate-100">
                          {item.name}
                        </p>

                        {item.isSystemRole && (
                          <span className="text-xs text-blue-600 dark:text-blue-400">
                            System role
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-300">
                    {item.description || "No description"}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-slate-300">
                      <Users
                        size={15}
                        className="text-gray-400 dark:text-slate-500"
                      />
                      {item.assignedUsersCount ?? 0}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-300">
                    {formatDate(item.createdAt)}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      {canEdit && (
                        <button
                          type="button"
                          title="Edit role"
                          onClick={() => {
                            setSelectedRole(item);
                            setIsEditModalOpen(true);
                          }}
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-500/10"
                        >
                          <Pencil size={16} />
                        </button>
                      )}

                      {canDelete && (
                        <button
                          type="button"
                          title={
                            item.isSystemRole
                              ? "System roles cannot be deleted"
                              : "Delete role"
                          }
                          disabled={item.isSystemRole}
                          onClick={() => handleDelete(item)}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30 dark:text-red-400 dark:hover:bg-red-500/10"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>

  {/* Add Role Modal */}
  <AddRoleModal
    isOpen={isAddModalOpen}
    onClose={() => setIsAddModalOpen(false)}
    onSubmit={handleCreateRole}
    submitting={submitting}
  />

  {/* Edit Role Modal */}
  <EditRoleModal
    isOpen={isEditModalOpen}
    onClose={() => {
      setIsEditModalOpen(false);
      setSelectedRole(null);
    }}
    selectedRole={selectedRole}
    onSubmit={handleEditRole}
    submitting={submitting}
  />
</MainLayout>
  );
}

export default Roles;
