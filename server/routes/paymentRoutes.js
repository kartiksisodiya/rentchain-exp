import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import Payment from "../models/Payment.js";
import Property from "../models/Property.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// ✅ Do NOT create Razorpay instance at top
// ❌ REMOVE THE FOLLOWING:
// const razorpay = new Razorpay({ ... });

// ✅ Instead use a safe lazy function
function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET;

  if (!keyId || !keySecret) {
    return null;
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
}

// ✅ Create order
router.post("/order", isAuthenticated, async (req, res) => {
  try {
    const rzp = getRazorpay();
    if (!rzp) {
      return res.status(422).json({
        success: false,
        message: "Razorpay keys missing in environment variables"
      });
    }

    const { propertyId, type } = req.body;
    const property = await Property.findById(propertyId).populate("landlord");

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const price = Number(String(property.price).replace(/[₹,\s]/g, "")) || 0;
    const amount = type === "security" ? price * 2 : price;

    const order = await rzp.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `txn_${Date.now()}`
    });

    await Payment.create({
      userId: req.user._id,
      propertyId,
      amount,
      paymentType: type,
      recipientRole: type === "security" ? "admin" : "landlord",
      razorpayOrderId: order.id,
      status: "pending"
    });

    res.json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount
    });

  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ message: "Payment initiation failed" });
  }
});

// ✅ Verify payment
router.post("/verify", isAuthenticated, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET;

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });

    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    if (expectedSignature === razorpay_signature) {
      payment.status = "success";
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.razorpaySignature = razorpay_signature;
      await payment.save();

      return res.json({ success: true, message: "Payment verified successfully!" });
    }

    payment.status = "failed";
    await payment.save();
    return res.status(400).json({ success: false, message: "Invalid signature" });

  } catch (error) {
    console.error("Verify Payment Error:", error);
    res.status(500).json({ message: "Verification failed" });
  }
});

// ✅ Get all payments
router.get("/history", isAuthenticated, async (req, res) => {
  try {
    const query =
      req.user.role === "admin"
        ? {}
        : req.user.role === "landlord"
        ? { recipientRole: "landlord" }
        : { userId: req.user._id };

    const payments = await Payment.find(query)
      .populate("propertyId", "title location")
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });

  } catch (error) {
    console.error("History Error:", error);
    res.status(500).json({ message: "Failed to fetch payment history" });
  }
});

export default router;
