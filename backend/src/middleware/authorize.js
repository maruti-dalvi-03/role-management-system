const VALID_MODULES = [
  "dashboard",
  "users",
  "roles",
  "reports",
  "settings",
  "profile",
];

const VALID_ACTIONS = ["view", "create", "edit", "delete"];

const authorize = (module, action = "view") => {
  return (req, res, next) => {
    if (
      !VALID_MODULES.includes(module) ||
      !VALID_ACTIONS.includes(action)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid permission configuration.",
      });
    }

    const permissions = req.user?.role?.permissions;
    const modulePermissions = permissions?.[module];

    if (!modulePermissions || modulePermissions[action] !== true) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You do not have permission to perform this action.",
      });
    }

    next();
  };
};

module.exports = authorize;