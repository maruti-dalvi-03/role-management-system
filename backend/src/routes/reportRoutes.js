const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const {
  getUserOverviewReport,
} = require("../controllers/reportController");

const router = express.Router();

router.get(
  "/overview",
  protect,
  authorize("reports", "view"),
  getUserOverviewReport
);

module.exports = router;