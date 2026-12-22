const express = require("express");
const { protect } = require("../middleware/auth");
const {
  getUserCheckoutInfo,
  updateUserCheckoutInfo,
  uploadAvatar
} = require("../controller/userController");

const { upload } = require("../middleware/uploadMiddleware");

const router = express.Router();

// User checkout information
router.route("/checkout-info/:userId")
  .get(protect, getUserCheckoutInfo)
  .put(protect, updateUserCheckoutInfo);

// Avatar upload
router.post("/avatar", protect, upload.single("avatar"), uploadAvatar);

module.exports = router;
