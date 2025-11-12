import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({
  path: path.join(__dirname, "config.env"),
});

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";


import { connection } from "./database/dbConnection.js";
import { errorMiddleware } from "./middlewares/error.js";
import userRouter from "./routes/userRouter.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import propertyRouter from "./routes/propertyRouter.js";
import authRoutes from "./routes/authRoutes.js"; // ✅ NEW import
import landlordRoutes from "./routes/landlordRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import { createDefaultAdmin } from "./automation/createDefaultAdmin.js";
import { removeUnverifiedAccounts } from "./automation/removeUnverifiedAccounts.js";

export const app = express();


// ============================
// 🧩 Middlewares
// ============================
app.use(
  cors({
    origin: [process.env.FRONTEND_URL || "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================
// 📁 Static Files
// ============================
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// ============================
// 🛣️ Routes
// ============================
app.use("/api/v1/auth", authRoutes); // ✅ NEW route for login/register
app.use("/api/v1/user", userRouter);
app.use("/api/v1/properties", propertyRouter);
app.use("/api/v1/appointments", appointmentRoutes);
app.use("/api/v1/landlord", landlordRoutes);
app.use("/api/v1/payment", paymentRoutes);
// ============================
// ⚙️ Automation Tasks
// ============================
removeUnverifiedAccounts();
createDefaultAdmin();

// ============================
// 🔗 DB Connection
// ============================
connection();

// ============================
// 🚨 Error Middleware
// ============================
app.use(errorMiddleware);
