const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const authCtrl = require("../controllers/authController");
const { authLimiter } = require("../middleware/limiter");

// Register
router.post(
  "/register",
  authLimiter,
  [
    body("name").optional().isLength({ min: 2 }).withMessage("Name too short"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password min 6 chars"),
  ],
  authCtrl.register
);

// Login
router.post(
  "/login",
  authLimiter,
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").exists().withMessage("Password required"),
  ],
  authCtrl.login
);

// Refresh token
router.post("/refresh", authCtrl.refresh);

// Logout
router.post("/logout", authCtrl.logout);

module.exports = router;