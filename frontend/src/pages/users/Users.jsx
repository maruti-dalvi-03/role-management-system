
import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Plus,
  Users as UsersIcon,
  Pencil,
  UserX,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Filter,
} from "lucide-react";

import MainLayout from "../../layouts/MainLayout";
import PageHeader from "../../components/common/PageHeader";
import {
  getUsers,
  getUserRoleOptions,
  deactivateUser,
  createUser,
  updateUser,
} from "../../features/users/userService";
import { useAuth } from "../../features/auth/authHooks";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";

function Users() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const canCreate = user?.role?.permissions?.users?.create === true;
  const canEdit = user?.role?.permissions?.users?.edit === true;
  const canDelete = user?.role?.permissions?.users?.delete === true;

  // Fetch users with search, role filter and pagination
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUsers({
        page,
        limit: 10,
        search,
        role: roleFilter,
      });

      setUsers(response.users || []);
      setPagination(response.pagination || null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, roleFilter]);

  // Fetch available roles for filter and modals
  const fetchRoles = async () => {
    try {
      const response = await getUserRoleOptions();
      setRoles(response.roles || []);
    } catch (err) {
      console.error("Unable to load role options:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    fetchRoles();
  }, []);

  // Search handler
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  // Role filter handler
  const handleRoleFilter = (value) => {
    setRoleFilter(value);
    setPage(1);
  };

  // Deactivate user
  const handleDeactivate = async (selectedUser) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${selectedUser.name}?`
    );

    if (!confirmed) return;

    try {
      await deactivateUser(selectedUser._id);
      await fetchUsers();
      setSuccessMessage("User deactivated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to deactivate user."
      );
    }
  };

  // Create user
  const handleCreateUser = async (formData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccessMessage("");

      await createUser(formData);

      setIsAddModalOpen(false);
      setPage(1);

      setSuccessMessage("User created successfully.");

      // Refresh the first page after creation
      const response = await getUsers({
        page: 1,
        limit: 10,
        search,
        role: roleFilter,
      });

      setUsers(response.users || []);
      setPagination(response.pagination || null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create user."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Edit user
  const handleEditUser = async (formData) => {
    try {
      setSubmitting(true);
      setError("");
      setSuccessMessage("");

      const payload = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
      };

      // Only update password when a new one is entered
      if (formData.password?.trim()) {
        payload.password = formData.password;
      }

      await updateUser(selectedUser._id, payload);

      setIsEditModalOpen(false);
      setSelectedUser(null);
      setSuccessMessage("User updated successfully.");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="User Management"
          description="Manage users, roles, and account status."
        />

        {/* Header actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
              All Users
            </h2>

            <p className="text-sm text-gray-500 dark:text-slate-400">
              Manage and monitor application users.
            </p>
          </div>

          {canCreate && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add User
            </button>
          )}
        </div>

        {/* Success message */}
        {successMessage && (
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            <span>{successMessage}</span>

            <button
              onClick={() => setSuccessMessage("")}
              className="font-medium hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Search and filter */}
        <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800 dark:focus:ring-blue-900/40"
            />
          </div>

          <div className="relative md:w-56">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
            />

            <select
              value={roleFilter}
              onChange={(e) => handleRoleFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-700 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:focus:bg-slate-800"
            >
              <option value="">All Roles</option>

              {roles.map((role) => (
                <option key={role._id} value={role._id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
            <span>{error}</span>

            <button
              onClick={fetchUsers}
              className="transition hover:text-red-900 dark:hover:text-red-200"
              aria-label="Retry loading users"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        )}

        {/* Users table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-900">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                    User
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                    Role
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                    Status
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                    Created
                  </th>

                  {(canEdit || canDelete) && (
                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {loading ? (
                  <tr>
                    <td
                      colSpan={canEdit || canDelete ? 5 : 4}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-slate-400"
                    >
                      Loading users...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canEdit || canDelete ? 5 : 4}
                      className="px-6 py-12 text-center"
                    >
                      <UsersIcon
                        size={32}
                        className="mx-auto mb-2 text-gray-300 dark:text-slate-600"
                      />

                      <p className="text-sm font-medium text-gray-700 dark:text-slate-300">
                        No users found
                      </p>

                      <p className="mt-1 text-xs text-gray-400 dark:text-slate-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                ) : (
                  users.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-gray-50 dark:hover:bg-slate-700/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                            {item.name?.charAt(0)?.toUpperCase()}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                              {item.name}
                            </p>

                            <p className="text-xs text-gray-500 dark:text-slate-400">
                              {item.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                          {item.role?.name || "Unassigned"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                            item.isActive
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.isActive
                                ? "bg-emerald-500"
                                : "bg-red-500"
                            }`}
                          />

                          {item.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </td>

                      {(canEdit || canDelete) && (
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            {canEdit && (
                              <button
                                onClick={() => {
                                  setSelectedUser(item);
                                  setIsEditModalOpen(true);
                                }}
                                title="Edit user"
                                className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                              >
                                <Pencil size={17} />
                              </button>
                            )}

                            {canDelete && item.isActive && (
                              <button
                                title="Deactivate user"
                                onClick={() => handleDeactivate(item)}
                                className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                              >
                                <UserX size={17} />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!loading && pagination && (
            <div className="flex flex-col gap-3 border-t border-gray-200 px-6 py-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500 dark:text-slate-400">
                Showing{" "}
                <span className="font-semibold text-gray-800 dark:text-slate-200">
                  {users.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-800 dark:text-slate-200">
                  {pagination.totalUsers}
                </span>{" "}
                users
              </p>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-500 dark:text-slate-400">
                  Page {pagination.currentPage} of{" "}
                  {pagination.totalPages}
                </span>

                <div className="flex gap-2">
                  <button
                    disabled={!pagination.hasPrevPage}
                    onClick={() => setPage((prev) => prev - 1)}
                    aria-label="Previous page"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    disabled={!pagination.hasNextPage}
                    onClick={() => setPage((prev) => prev + 1)}
                    aria-label="Next page"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        roles={roles}
        onSubmit={handleCreateUser}
        submitting={submitting}
      />

      {/* Edit User Modal */}
      <EditUserModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedUser(null);
        }}
        selectedUser={selectedUser}
        roles={roles}
        onSubmit={handleEditUser}
        submitting={submitting}
      />
    </MainLayout>
  );
}

export default Users;
