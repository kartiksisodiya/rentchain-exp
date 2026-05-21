// import mongoose from "mongoose";

// const paymentSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     propertyId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Property",
//       required: true,
//     },
//     amount: { type: Number, required: true },
//     paymentType: {
//       type: String,
//       enum: ["security", "rent"],
//       required: true,
//     },
//     recipientRole: {
//       type: String,
//       enum: ["admin", "landlord"],
//       required: true,
//     },
//     razorpayOrderId: String,
//     razorpayPaymentId: String,
//     razorpaySignature: String,
//     status: {
//       type: String,
//       enum: ["success", "failed", "pending"],
//       default: "pending",
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Payment", paymentSchema);
// models/Payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    amount: { type: Number, required: true },
    paymentType: {
      type: String,
      enum: ["move_in", "monthly_rent", "security_deposit"],
      required: true,
    },
    recipientRole: {
      type: String,
      enum: ["admin", "landlord","owner"],
      required: true,
    },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    contractAddress: { type: String }, // <-- new field
    status: {
      type: String,
      enum: ["success", "failed", "pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Payment", paymentSchema);
