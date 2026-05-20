import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

/**
 * Props:
 *  - propertyId (string) required
 *  - months (number) default 1
 *  - onSuccess (fn) optional; receives backend verify response
 */
export default function PaymentFlow({ propertyId, months = 1, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const createOrderAndOpen = async () => {
    if (!propertyId) return toast.error("Property ID missing");

    try {
      setLoading(true);
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/payment/order",
        { propertyId, months },
        { withCredentials: true }
      );

      if (!data?.success) {
        toast.error(data?.message || "Failed to create order");
        return;
      }

      const key = data.key || process.env.REACT_APP_RAZORPAY_KEY_ID || data.key_id;
      const orderId = data.orderId || data.id || data.order_id;
      const amountPaise = data.amountPaise ?? data.amount ?? data.amount_in_paise;

      if (!window.Razorpay) {
        const s = document.createElement("script");
        s.src = "https://checkout.razorpay.com/v1/checkout.js";
        document.body.appendChild(s);
        await new Promise((r) => (s.onload = r));
      }

      const options = {
        key,
        amount: amountPaise,
        currency: "INR",
        name: "RentChain / AcroRent",
        description: "Security Deposit",
        order_id: orderId,
        handler: async (response) => {
          try {
            const verifyRes = await axios.post(
              "http://localhost:4000/api/v1/payment/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                propertyId,
                months,
              },
              { withCredentials: true }
            );

            if (verifyRes.data?.success) {
              toast.success("Payment verified and booking created ✅");
              if (typeof onSuccess === "function") onSuccess(verifyRes.data);
            } else {
              toast.error(verifyRes.data?.message || "Verification failed");
            }
          } catch (err) {
            console.error("verify error", err);
            toast.error(err.response?.data?.message || "Verification error");
          }
        },
        prefill: { name: "", email: "" },
        theme: { color: "#2563EB" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("create order error", err);
      toast.error(err.response?.data?.message || "Could not create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={createOrderAndOpen}
      disabled={loading}
      className={`w-full py-2 rounded-lg text-white ${loading ? "bg-gray-400" : "bg-purple-600 hover:bg-purple-700"}`}
    >
      {loading ? "Processing..." : "Pay Security Deposit"}
    </button>
  );
}
