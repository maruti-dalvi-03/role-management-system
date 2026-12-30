const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const success = (module, action) => (req, res) => {
  res.status(200).json({
    success: true,
    message: `RBAC check passed: ${module}.${action}`,
    role: req.user.role.name,
  });
};

// Dashboard
router.get(
  "/dashboard",
  protect,
  authorize("dashboard", "view"),
  success("dashboard", "view")
);

// User permissions
router.get(
  "/users",
  protect,
  authorize("users", "view"),
  success("users", "view")
);

router.post(
  "/users",
  protect,
  authorize("users", "create"),
  success("users", "create")
);

router.put(
  "/users/:id",
  protect,
  authorize("users", "edit"),
  success("users", "edit")
);

router.delete(
  "/users/:id",
  protect,
  authorize("users", "delete"),
  success("users", "delete")
);

// Role Management
router.get(
  "/roles",
  protect,
  authorize("roles", "view"),
  success("roles", "view")
);

// Reports
router.get(
  "/reports",
  protect,
  authorize("reports", "view"),
  success("reports", "view")
);

// Settings
router.get(
  "/settings",
  protect,
  authorize("settings", "view"),
  success("settings", "view")
);

// My Profile
router.get(
  "/profile",
  protect,
  authorize("profile", "view"),
  success("profile", "view")
);

module.exports = router;