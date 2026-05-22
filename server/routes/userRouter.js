import express from "express";
import {
  register,
  verifyOTP,
  login,
  logout,
  getUser,
  forgotPassword,
  resetPassword,
  switchRole, // ✅ added controller
} from "../controllers/userController.js";

import { isAuthenticated } from "../middlewares/auth.js";
import {
  saveWalletAddress,
} from "../controllers/userController.js";

const router = express.Router();

// 🔹 Auth & User Routes
router.post("/register", register);
router.post("/otp-verification", verifyOTP);
router.post("/login", login);
router.get("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, getUser);
router.post("/password/forgot", forgotPassword);
router.put("/password/reset/:token", resetPassword);
router.put(
  "/wallet",
  isAuthenticated,
  saveWalletAddress
);

// 🔹 Role Switching Route
router.put("/switch-role", isAuthenticated, switchRole); // ✅ added this



export default router;
