// import ErrorHandler from "../middlewares/error.js";
// import { catchAsyncError } from "../middlewares/catchAsyncError.js";
// import { User } from "../models/userModel.js";
// import { sendEmail } from "../utils/sendEmail.js";
// import twilio from "twilio";
// import { sendToken } from "../utils/sendToken.js";
// import crypto from "crypto";

// const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

// // ===========================================================
// // 🔹 REGISTER USER
// // ===========================================================
// export const register = catchAsyncError(async (req, res, next) => {
//   const { name, email, phone, password, verificationMethod, role } = req.body;

//   if (!name || !email || !phone || !password || !verificationMethod) {
//     return next(new ErrorHandler("All fields are required.", 400));
//   }

//   const phoneRegex = /^\+91\s?[6-9]\d{9}$/;
//   if (!phoneRegex.test(phone)) {
//     return next(new ErrorHandler("Invalid phone number.", 400));
//   }

//   const existingUser = await User.findOne({
//     $or: [{ email, accountVerified: true }, { phone, accountVerified: true }],
//   });

//   if (existingUser) {
//     return next(new ErrorHandler("Phone or Email is already used.", 400));
//   }

//   // 👇 Optional role (default tenant, admin must be set manually)
//   const validRole = ["tenant", "landlord"].includes(role) ? role : "tenant";

//   const user = await User.create({
//     name,
//     email,
//     phone,
//     password,
//     role: validRole,
//   });

//   const verificationCode = await user.generateVerificationCode();
//   await user.save();

//   await sendVerificationCode(
//     verificationMethod,
//     verificationCode,
//     name,
//     email,
//     phone
//   );

//   res.status(200).json({
//     success: true,
//     message: `Verification code sent via ${verificationMethod}.`,
//   });
// });

// // ===========================================================
// // 🔹 SEND VERIFICATION CODE
// // ===========================================================
// async function sendVerificationCode(
//   verificationMethod,
//   verificationCode,
//   name,
//   email,
//   phone
// ) {
//   if (verificationMethod === "email") {
//     const message = `
//       <div style="font-family: Arial, sans-serif; padding: 20px;">
//         <h2 style="color:#4CAF50;">Verification Code</h2>
//         <p>Your code is:</p>
//         <h3>${verificationCode}</h3>
//         <p>This code expires in 10 minutes.</p>
//       </div>`;
//     await sendEmail({ email, subject: "Your Verification Code", message });
//   } else if (verificationMethod === "phone") {
//     const spacedCode = verificationCode.toString().split("").join(" ");
//     await client.calls.create({
//       twiml: `<Response><Say>Your verification code is ${spacedCode}.</Say></Response>`,
//       from: process.env.TWILIO_PHONE_NUMBER,
//       to: phone,
//     });
//   }
// }

// // ===========================================================
// // 🔹 VERIFY OTP
// // ===========================================================
// export const verifyOTP = catchAsyncError(async (req, res, next) => {
//   const { email, phone, otp } = req.body;

//   const user = await User.findOne({
//     $or: [
//       { email, accountVerified: false },
//       { phone, accountVerified: false },
//     ],
//   }).sort({ createdAt: -1 });

//   if (!user) return next(new ErrorHandler("User not found.", 404));
//   if (user.verificationCode !== Number(otp))
//     return next(new ErrorHandler("Invalid OTP.", 400));

//   if (Date.now() > new Date(user.verificationCodeExpire).getTime()) {
//     return next(new ErrorHandler("OTP expired.", 400));
//   }

//   user.accountVerified = true;
//   user.verificationCode = undefined;
//   user.verificationCodeExpire = undefined;
//   await user.save({ validateModifiedOnly: true });

//   sendToken(user, 200, "Account Verified.", res);
// });

// // ===========================================================
// // 🔹 LOGIN
// // ===========================================================
// export const login = catchAsyncError(async (req, res, next) => {
//   const { email, password } = req.body;
//   if (!email || !password)
//     return next(new ErrorHandler("Email and password required.", 400));

//   const user = await User.findOne({ email, accountVerified: true }).select("+password");
//   if (!user || !(await user.comparePassword(password))) {
//     return next(new ErrorHandler("Invalid email or password.", 400));
//   }

//   sendToken(user, 200, "Logged in successfully.", res);
// });

// // ===========================================================
// // 🔹 LOGOUT
// // ===========================================================
// export const logout = catchAsyncError(async (req, res) => {
//   res
//     .cookie("token", "", { expires: new Date(Date.now()), httpOnly: true })
//     .status(200)
//     .json({ success: true, message: "Logged out successfully." });
// });

// // ===========================================================
// // 🔹 GET USER PROFILE
// // ===========================================================
// export const getUser = catchAsyncError(async (req, res) => {
//   res.status(200).json({
//     success: true,
//     user: req.user,
//   });
// });

// // ===========================================================
// // 🔹 FORGOT PASSWORD
// // ===========================================================
// export const forgotPassword = catchAsyncError(async (req, res, next) => {
//   const user = await User.findOne({ email: req.body.email, accountVerified: true });
//   if (!user) return next(new ErrorHandler("User not found.", 404));

//   const resetToken = user.generateResetPasswordToken();
//   await user.save({ validateBeforeSave: false });

//   const resetUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
//   const message = `Your reset password link: ${resetUrl}`;

//   try {
//     await sendEmail({ email: user.email, subject: "Reset Password", message });
//     res.status(200).json({ success: true, message: `Email sent to ${user.email}` });
//   } catch (error) {
//     user.resetPasswordToken = undefined;
//     user.resetPasswordExpire = undefined;
//     await user.save({ validateBeforeSave: false });
//     return next(new ErrorHandler("Failed to send reset email.", 500));
//   }
// });

// // ===========================================================
// // 🔹 RESET PASSWORD
// // ===========================================================
// export const resetPassword = catchAsyncError(async (req, res, next) => {
//   const resetToken = crypto.createHash("sha256").update(req.params.token).digest("hex");
//   const user = await User.findOne({
//     resetPasswordToken: resetToken,
//     resetPasswordExpire: { $gt: Date.now() },
//   });

//   if (!user) return next(new ErrorHandler("Token invalid or expired.", 400));
//   if (req.body.password !== req.body.confirmPassword)
//     return next(new ErrorHandler("Passwords do not match.", 400));

//   user.password = req.body.password;
//   user.resetPasswordToken = undefined;
//   user.resetPasswordExpire = undefined;
//   await user.save();

//   sendToken(user, 200, "Password reset successfully.", res);
// });

// // ===========================================================
// // 🔹 SWITCH ROLE (tenant ↔ landlord)
// // ===========================================================
// // ===========================================================
// // 🔹 SWITCH ROLE (tenant ↔ landlord)
// // ===========================================================
// export const switchRole = catchAsyncError(async (req, res, next) => {
//   const user = await User.findById(req.user._id);
//   if (!user) return next(new ErrorHandler("User not found.", 404));
//   if (user.role === "admin")
//     return next(new ErrorHandler("Admin role cannot be changed.", 400));

//   user.role = user.role === "tenant" ? "landlord" : "tenant";
//   await user.save({ validateModifiedOnly: true });

//   const updatedUser = await User.findById(req.user._id).select("-password");

//   res.status(200).json({
//     success: true,
//     message: `Role switched to ${updatedUser.role}`,
//     user: updatedUser,
//   });
// });
import ErrorHandler from "../middlewares/error.js";
import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import twilio from "twilio";
import { sendToken } from "../utils/sendToken.js";
import crypto from "crypto";

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

/* ===========================================================
    🔹 REGISTER USER
=========================================================== */
export const register = catchAsyncError(async (req, res, next) => {
  const { name, email, phone, password, verificationMethod, role } = req.body;

  if (!name || !email || !phone || !password || !verificationMethod) {
    return next(new ErrorHandler("All fields are required.", 400));
  }

  const phoneRegex = /^\+91\s?[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    return next(new ErrorHandler("Invalid phone number.", 400));
  }

  const existingUser = await User.findOne({
    $or: [{ email, accountVerified: true }, { phone, accountVerified: true }],
  });

  if (existingUser) {
    return next(new ErrorHandler("Phone or Email is already used.", 400));
  }

  const validRole = ["tenant", "landlord"].includes(role) ? role : "tenant";

  const user = await User.create({
    name,
    email,
    phone,
    password,
    role: validRole,
  });

  const verificationCode = await user.generateVerificationCode();
  await user.save();

  await sendVerificationCode(
    verificationMethod,
    verificationCode,
    name,
    email,
    phone
  );

  res.status(200).json({
    success: true,
    message: `Verification code sent via ${verificationMethod}.`,
  });
});

/* ===========================================================
    🔹 SEND VERIFICATION CODE (Email or Twilio Call)
=========================================================== */
async function sendVerificationCode(
  verificationMethod,
  verificationCode,
  name,
  email,
  phone
) {
  if (verificationMethod === "email") {
    const message = `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Your Verification Code</h2>
        <h3>${verificationCode}</h3>
        <p>Expires in 10 minutes.</p>
      </div>`;
    await sendEmail({ email, subject: "Your Verification Code", message });

  } else if (verificationMethod === "phone") {
    const spacedCode = verificationCode.toString().split("").join(" ");
    await client.calls.create({
      twiml: `<Response><Say>Your verification code is ${spacedCode}.</Say></Response>`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone,
    });
  }
}

/* ===========================================================
    🔹 VERIFY OTP
=========================================================== */
export const verifyOTP = catchAsyncError(async (req, res, next) => {
  const { email, phone, otp } = req.body;

  const user = await User.findOne({
    $or: [
      { email, accountVerified: false },
      { phone, accountVerified: false },
    ],
  }).sort({ createdAt: -1 });

  if (!user) return next(new ErrorHandler("User not found.", 404));
  if (user.verificationCode !== Number(otp))
    return next(new ErrorHandler("Invalid OTP.", 400));

  if (Date.now() > new Date(user.verificationCodeExpire).getTime()) {
    return next(new ErrorHandler("OTP expired.", 400));
  }

  user.accountVerified = true;
  user.verificationCode = undefined;
  user.verificationCodeExpire = undefined;
  await user.save({ validateModifiedOnly: true });

  sendToken(user, 200, "Account Verified.", res);
});

/* ===========================================================
    🔹 LOGIN
=========================================================== */
export const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password)
    return next(new ErrorHandler("Email and password required.", 400));

  const user = await User.findOne({ email, accountVerified: true }).select(
    "+password"
  );

  if (!user || !(await user.comparePassword(password))) {
    return next(new ErrorHandler("Invalid email or password.", 400));
  }

  sendToken(user, 200, "Logged in successfully.", res);
});

/* ===========================================================
    🔹 LOGOUT
=========================================================== */
export const logout = catchAsyncError(async (req, res) => {
  res
    .cookie("token", "", { expires: new Date(Date.now()), httpOnly: true })
    .status(200)
    .json({ success: true, message: "Logged out successfully." });
});

/* ===========================================================
    🔹 GET LOGGED-IN USER
=========================================================== */
export const getUser = catchAsyncError(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

/* ===========================================================
    🔹 FORGOT PASSWORD
=========================================================== */
export const forgotPassword = catchAsyncError(async (req, res, next) => {
  const user = await User.findOne({
    email: req.body.email,
    accountVerified: true,
  });

  if (!user) return next(new ErrorHandler("User not found.", 404));

  const resetToken = user.generateResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
  const message = `Your reset password link: ${resetUrl}`;

  try {
    await sendEmail({ email: user.email, subject: "Reset Password", message });
    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email}`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new ErrorHandler("Failed to send reset email.", 500));
  }
});

/* ===========================================================
    🔹 RESET PASSWORD
=========================================================== */
export const resetPassword = catchAsyncError(async (req, res, next) => {
  const resetToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: resetToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) return next(new ErrorHandler("Token invalid or expired.", 400));
  if (req.body.password !== req.body.confirmPassword)
    return next(new ErrorHandler("Passwords do not match.", 400));

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  sendToken(user, 200, "Password reset successfully.", res);
});

/* ===========================================================
    🔹 SWITCH ROLE (tenant ↔ landlord)
=========================================================== */
export const switchRole = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.user._id);
  if (!user) return next(new ErrorHandler("User not found.", 404));

  if (user.role === "admin")
    return next(new ErrorHandler("Admin role cannot be changed.", 400));

  user.role = user.role === "tenant" ? "landlord" : "tenant";
  await user.save({ validateModifiedOnly: true });

  const updatedUser = await User.findById(req.user._id).select("-password");

  res.status(200).json({
    success: true,
    message: `Role switched to ${updatedUser.role}`,
    user: updatedUser,
  });
});

export const saveWalletAddress =
  async (
    req,
    res
  ) => {

    try {

      const {
        walletAddress,
      } = req.body;

      if (
        !walletAddress
      ) {

        return res.status(400).json({
          success: false,
          message:
            "Wallet address required",
        });
      }

      const user =
        await User.findByIdAndUpdate(
          req.user._id,
          {
            walletAddress,
          },
          {
            new: true,
          }
        );

      return res.status(200).json({
        success: true,
        message:
          "Wallet connected successfully",
        user,
      });

    } catch (error) {

      console.error(
        error
      );

      return res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };