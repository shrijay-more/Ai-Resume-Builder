import express from "express";

import {
  registerUser,
  loginUser,
  googleLogin,
  logoutUser,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

import {
  registerLimiter,
  loginLimiter,
  googleLoginLimiter,
  forgotPasswordLimiter,
  forgotPasswordEmailLimiter,
  resetPasswordLimiter,
} from "../middleware/rateLimiters.js";

const router = express.Router();

// User registration
router.post("/register", registerLimiter, registerUser);

// User login
router.post("/login", loginLimiter, loginUser);

// Google login
router.post("/google", googleLoginLimiter, googleLogin);

// Logout
router.post("/logout", protect, logoutUser);

// Forgot password
router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  forgotPasswordEmailLimiter,
  forgotPassword,
);

// Reset password
router.post(
  "/reset-password/:token",
  resetPasswordLimiter,
  resetPassword,
);

export default router;