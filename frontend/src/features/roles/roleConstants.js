
export const MODULES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "users", label: "User Management" },
  { key: "roles", label: "Role Management" },
  { key: "reports", label: "Reports" },
  { key: "settings", label: "Settings" },
  { key: "profile", label: "My Profile" },
];

export const ACTIONS = ["view", "create", "edit", "delete"];

export const getDefaultPermissions = () => {
  return Object.fromEntries(
    MODULES.map((module) => [
      module.key,
      {
        view: false,
        create: false,
        edit: false,
        delete: false,
      },
    ])
  );
};
