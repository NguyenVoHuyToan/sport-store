const express = require("express");
const { body } = require("express-validator");
const { registerUser, loginUser } = require("../controller/authController");

const router = express.Router();

// @route   POST /api/auth/register
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Please include a valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  ],
  registerUser
);

// @route   POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Please include a valid email"),
    body("password").notEmpty().withMessage("Password is required")
  ],
  loginUser
);

module.exports = router;
