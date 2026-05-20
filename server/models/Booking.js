import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property", required: true },
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    landlordId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startDate: { type: Date, default: Date.now },
    monthsBooked: { type: Number, default: 1 },
    rentTotalINR: { type: Number, required: true }, // INR
    depositINR: { type: Number, required: true }, // INR
    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment", required: true },
    status: {
      type: String,
      enum: ["pending", "active", "ended", "disputed", "cancelled"],
      default: "pending",
    },
    ledgerTxHash: { type: String }, // optional on-chain tx hash
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", BookingSchema);
export default Booking;
