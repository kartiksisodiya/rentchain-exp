// server/utils/razorpayInstance.js
import Razorpay from "razorpay";

/**
 * Lazy Razorpay factory.
 * Call getRazorpay() inside route handlers (so dotenv has already loaded).
 */
export function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET;

  // helpful debug when starting server
  // console.log("getRazorpay keys:", keyId, Boolean(keySecret));

  if (!keyId || !keySecret) {
    throw new Error("Razorpay keys missing in environment (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET)");
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}
