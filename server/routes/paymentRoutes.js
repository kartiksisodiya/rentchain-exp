// import express from "express";
// import Razorpay from "razorpay";
// import crypto from "crypto";
// import { isAuthenticated } from "../middlewares/auth.js";
// import Payment from "../models/Payment.js";
// import Property from "../models/Property.js";

// const router = express.Router();

// // Lazy Razorpay instance loader
// function getRazorpay() {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET;

//   console.log("INIT RAZORPAY:", keyId, keySecret);

//   if (!keyId || !keySecret) {
//     throw new Error("Razorpay keys missing");
//   }

//   return new Razorpay({
//     key_id: keyId,
//     key_secret: keySecret,
//   });
// }

// // CREATE ORDER
// router.post("/order", isAuthenticated, async (req, res) => {
//   try {
//     const rzp = getRazorpay();

//     const { propertyId, type } = req.body;
//     const property = await Property.findById(propertyId);

//     if (!property) {
//       return res.status(404).json({ message: "Property not found" });
//     }

//     const amount = Number(property.price) * 100;

//     const order = await rzp.orders.create({
//       amount,
//       currency: "INR",
//       receipt: "receipt_" + Date.now(),
//     });

//     res.json({
//       success: true,
//       key: process.env.RAZORPAY_KEY_ID,
//       orderId: order.id,
//       amount: amount / 100,
//     });

//   } catch (error) {
//     console.error("Order Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// // VERIFY PAYMENT
// router.post("/verify", isAuthenticated, async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

//     const expected = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (expected !== razorpay_signature) {
//       return res.status(400).json({ success: false, message: "Invalid signature" });
//     }

//     res.json({ success: true, message: "Payment verified" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// export default router;
import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/order", isAuthenticated, createOrder);
router.post("/verify", isAuthenticated, verifyPayment);

export default router;
