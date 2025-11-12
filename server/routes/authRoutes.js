import express from "express";
import { User } from "../models/userModel.js";
import { sendToken } from "../utils/sendToken.js";
import { isAuthenticated, authorizeRoles } from "../middlewares/auth.js";
import bcrypt from "bcrypt";

const router = express.Router();

// ============================
// 🧾 Register (Tenant / Landlord / Admin)
// ============================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    // Prevent duplicate accounts
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password, phone, role });
    sendToken(user, 201, "Registered successfully", res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ============================
// 🔑 Login (All roles)
// ============================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    sendToken(user, 200, "Login successful", res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ============================
// 🚪 Logout
// ============================
router.get("/logout", (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });
  res.json({ success: true, message: "Logged out successfully" });
});

// ============================
// 👤 Get My Profile
// ============================
router.get("/me", isAuthenticated, async (req, res) => {
  res.json({ user: req.user });
});

// ============================
// 🛠️ Admin — Get All Users
// ============================
router.get("/admin/users", isAuthenticated, authorizeRoles("admin"), async (req, res) => {
  const users = await User.find();
  res.json({ users });
});

export default router;
