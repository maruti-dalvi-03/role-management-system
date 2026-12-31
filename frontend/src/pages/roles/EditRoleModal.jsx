
import { useEffect, useState } from "react";
import { X, ShieldCheck, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createRoleSchema } from "../../features/roles/roleValidation";
import {
  MODULES,
  ACTIONS,
  getDefaultPermissions,
} from "../../features/roles/roleConstants";

const EditRoleModal = ({
  isOpen,
  onClose,
  selectedRole,
  onSubmit,
  submitting,
}) => {
  const [permissions, setPermissions] = useState(getDefaultPermissions());

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createRoleSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (isOpen && selectedRole) {
      reset({
        name: selectedRole.name || "",
        description: selectedRole.description || "",
      });

      const defaults = getDefaultPermissions();
      const existingPermissions = selectedRole.permissions || {};

      const mergedPermissions = Object.fromEntries(
        MODULES.map((module) => [
          module.key,
          {
            ...defaults[module.key],
            ...(existingPermissions[module.key] || {}),
          },
        ])
      );

      setPermissions(mergedPermissions);
    }
  }, [isOpen, selectedRole, reset]);

  if (!isOpen || !selectedRole) return null;

  const togglePermission = (module, action) => {
    setPermissions((previous) => ({
      ...previous,
      [module]: {
        ...previous[module],
        [action]: !previous[module][action],
      },
    }));
  };

  const submitForm = (formData) => {
    onSubmit({
      ...formData,
      permissions,
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-900/40";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-800">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2 dark:bg-blue-500/10">
              <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-slate-100">
                Edit Role
              </h2>

              <p className="text-sm text-gray-500 dark:text-slate-400">
                Update role details and permissions.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(submitForm)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-6 overflow-y-auto p-6">

            {/* Role Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-slate-300">
                Role Name
              </label>

              <input
                {...register("name")}
                disabled={selectedRole.isSystemRole}
                className={`${inputClass} disabled:cursor-not-allowed disabled:bg-gray-100 dark:disabled:bg-slate-700 dark:disabled:text-slate-400`}
              />

              {selectedRole.isSystemRole && (
                <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
                  System role names cannot be changed.
                </p>
              )}

              {errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-slate-300">
                Description
              </label>

              <textarea
                {...register("description")}
                rows={3}
                className={`${inputClass} resize-y`}
                placeholder="Describe the role responsibilities..."
              />

              {errors.description && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Permission Matrix */}
            <div>
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">
                  Permission Matrix
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
                  Configure access for each module.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-slate-700">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-gray-50 dark:bg-slate-900">
                    <tr>
                      <th className="px-4 py-3 text-sm font-semibold text-gray-700 dark:text-slate-300">
                        Module
                      </th>

                      {ACTIONS.map((action) => (
                        <th
                          key={action}
                          className="px-4 py-3 text-center text-sm font-semibold capitalize text-gray-700 dark:text-slate-300"
                        >
                          {action}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                    {MODULES.map((module) => (
                      <tr
                        key={module.key}
                        className="transition hover:bg-gray-50/70 dark:hover:bg-slate-700/40"
                      >
                        <td className="px-4 py-3 text-sm font-medium text-gray-800 dark:text-slate-200">
                          {module.label}
                        </td>

                        {ACTIONS.map((action) => (
                          <td
                            key={action}
                            className="px-4 py-3 text-center"
                          >
                            <input
                              type="checkbox"
                              checked={permissions[module.key][action]}
                              onChange={() =>
                                togglePermission(module.key, action)
                              }
                              aria-label={`${module.label} ${action} permission`}
                              className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-slate-500 dark:focus:ring-offset-slate-800"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-100 bg-white px-6 py-4 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <ShieldCheck size={16} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRoleModal;
