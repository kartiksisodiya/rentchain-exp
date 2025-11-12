import { catchAsyncError } from "./catchAsyncError.js";
import ErrorHandler from "./error.js";
import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";

// ============================
// 🔐 Check Authentication
// ============================
export const isAuthenticated = catchAsyncError(async (req, res, next) => {
  let token = req.cookies?.token;

  // ✅ Also allow Authorization header (useful for frontend fetch/axios)
  if (!token && req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new ErrorHandler("Authentication required. Please log in.", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id).select("name email role");

    if (!req.user) {
      return next(new ErrorHandler("User not found. Invalid token.", 404));
    }

    next();
  } catch (err) {
    return next(new ErrorHandler("Invalid or expired token.", 401));
  }
});

// ============================
// 🧾 Role-based Authorization
// ============================
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ErrorHandler("User not authenticated.", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `Access denied. This action requires one of the following roles: ${roles.join(", ")}`,
          403
        )
      );
    }
    next();
  };
};
