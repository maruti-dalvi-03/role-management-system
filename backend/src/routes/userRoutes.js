const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserRoleOptions,
} = require("../controllers/userController");

router.use(protect);

router.get("/", authorize("users", "view"), getUsers);

router.get(
  "/filter-options/roles",
  authorize("users", "view"),
  getUserRoleOptions
);

router.get("/:id", authorize("users", "view"), getUserById);

router.post("/", authorize("users", "create"), createUser);

router.put("/:id", authorize("users", "edit"), updateUser);

router.delete("/:id", authorize("users", "delete"), deleteUser);

module.exports = router;