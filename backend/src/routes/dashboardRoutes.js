const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const {
  getDashboardStats,
} = require("../controllers/dashboardController");

router.get(
  "/stats",
  protect,
  authorize("dashboard", "view"),
  getDashboardStats
);

module.exports = router;
