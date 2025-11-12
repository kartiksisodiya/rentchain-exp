import Razorpay from "razorpay";
import crypto from "crypto";
import Payment from "../models/Payment.js";
import Appointment from "../models/Appointment.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

export const createPaymentOrder = async (req, res) => {
  try {
    const { amount, appointmentId, propertyId } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    await Payment.create({
      appointmentId,
      userId: req.user._id,
      propertyId,
      amount,
      paymentId: order.id,
    });

    res.status(200).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    const valid = expectedSignature === razorpay_signature;

    if (valid) {
      await Payment.findOneAndUpdate(
        { paymentId: razorpay_order_id },
        { paymentStatus: "Success" }
      );

      res.json({ success: true, message: "Payment verified successfully!" });
    } else {
      res.status(400).json({ success: false, message: "Invalid signature" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
