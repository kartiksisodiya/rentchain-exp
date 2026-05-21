// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";

// const __dirname = path.dirname(fileURLToPath(import.meta.url));

// dotenv.config({
//   path: path.join(__dirname, "config.env"),
// });

// import express from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";


// import { connection } from "./database/dbConnection.js";
// import { errorMiddleware } from "./middlewares/error.js";
// import userRouter from "./routes/userRouter.js";
// import appointmentRoutes from "./routes/appointmentRoutes.js";
// import propertyRouter from "./routes/propertyRouter.js";
// import authRoutes from "./routes/authRoutes.js"; // ✅ NEW import
// import landlordRoutes from "./routes/landlordRoutes.js";
// import paymentRoutes from "./routes/paymentRoutes.js";
// import { createDefaultAdmin } from "./automation/createDefaultAdmin.js";
// import { removeUnverifiedAccounts } from "./automation/removeUnverifiedAccounts.js";

// export const app = express();


// // ============================
// // 🧩 Middlewares
// // ============================
// app.use(
//   cors({
//     origin: [process.env.FRONTEND_URL || "http://localhost:5173"],
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );

// app.use(cookieParser());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ============================
// // 📁 Static Files
// // ============================
// app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// // ============================
// // 🛣️ Routes
// // ============================
// app.use("/api/v1/auth", authRoutes); // ✅ NEW route for login/register
// app.use("/api/v1/user", userRouter);
// app.use("/api/v1/properties", propertyRouter);
// app.use("/api/v1/appointments", appointmentRoutes);
// app.use("/api/v1/landlord", landlordRoutes);
// app.use("/api/v1/payment", paymentRoutes);
// // ============================
// // ⚙️ Automation Tasks
// // ============================
// removeUnverifiedAccounts();
// createDefaultAdmin();

// // ============================
// // 🔗 DB Connection
// // ============================
// connection();

// // ============================
// // 🚨 Error Middleware
// // ============================
// app.use(errorMiddleware);
// app.js
// ========================================
// 🌟 Load Environment Variables FIRST
// ========================================
// ======================================
// 🌟 Load Environment Variables FIRST
// ======================================
// ===============================
// ✅ Load Environment Variables FIRST
// ===============================
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Debug to verify env loading
console.log("DOTENV LOADING FROM:", path.join(__dirname, "config.env"));
console.log("FILE EXISTS:", fs.existsSync(path.join(__dirname, "config.env")));

dotenv.config({
  path: path.join(__dirname, "config.env"),
});

// Show Razorpay keys for debugging
console.log("Loaded Key ID:", process.env.RAZORPAY_KEY_ID);
console.log("Loaded Key Secret:", process.env.RAZORPAY_KEY_SECRET);

// ===============================
// 🌟 Import other modules AFTER dotenv
// ===============================
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connection } from "./database/dbConnection.js";
import { errorMiddleware } from "./middlewares/error.js";

// Routes
import userRouter from "./routes/userRouter.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import propertyRouter from "./routes/propertyRouter.js";
import authRoutes from "./routes/authRoutes.js";
import landlordRoutes from "./routes/landlordRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import contractRoutes from "./routes/contractRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

// Automation
import { createDefaultAdmin } from "./automation/createDefaultAdmin.js";
import { removeUnverifiedAccounts } from "./automation/removeUnverifiedAccounts.js";

// ===============================
// 🌟 Create Express App
// ===============================
export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ===============================
// 📌 API ROUTES
// ===============================
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/properties", propertyRouter);
app.use("/api/v1/appointments", appointmentRoutes);
app.use("/api/v1/landlord", landlordRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/contract", contractRoutes);
app.use("/api/v1/requests", requestRoutes);
app.use("/api/v1/bookings", bookingRoutes);
// Health Check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date() });
});

// ===============================
// ⚙ Automation
// ===============================
removeUnverifiedAccounts();
createDefaultAdmin();

// ===============================
// 📌 Database Connection
// ===============================
connection();

// ===============================
// 🚨 Global Error Handler
// ===============================
app.use(errorMiddleware);
