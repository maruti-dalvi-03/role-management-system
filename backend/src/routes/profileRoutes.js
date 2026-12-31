
const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");

const {
  getMyProfile,
  updateMyProfile,
} = require("../controllers/profileController");

const router = express.Router();

router.use(protect);

router.get(
  "/me",
  authorize("profile", "view"),
  getMyProfile
);

router.put(
  "/me",
  authorize("profile", "edit"),
  updateMyProfile
);

module.exports = router;
