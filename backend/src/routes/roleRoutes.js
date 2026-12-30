const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const {
  getRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
} = require("../controllers/roleController");

router.use(protect);

router.get("/", authorize("roles", "view"), getRoles);

router.get("/:id", authorize("roles", "view"), getRoleById);

router.post("/", authorize("roles", "create"), createRole);

router.put("/:id", authorize("roles", "edit"), updateRole);

router.delete("/:id", authorize("roles", "delete"), deleteRole);

module.exports = router;