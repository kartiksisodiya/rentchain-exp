import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const PaymentFlow = ({ propertyId, type = "security" }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);

      // Step 1️⃣ — Create Razorpay Order
      const { data: orderData } = await axios.post(
        "http://localhost:4000/api/v1/payment/order",
        { propertyId, type },
        { withCredentials: true }
      );

      const { key, amount, orderId } = orderData;

      if (!window.Razorpay) {
        toast.error("Razorpay SDK not loaded.");
        setLoading(false);
        return;
      }

      // Step 2️⃣ — Initialize Razorpay Checkout
      const options = {
        key,
        amount: amount * 100,
        currency: "INR",
        name: "AcroRent",
        description: "Secure property payment",
        order_id: orderId,
        handler: async (response) => {
          const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = response;

          try {
            // Step 3️⃣ — Verify Payment (backend auto-deploys contract)
            const { data: verifyRes } = await axios.post(
              "http://localhost:4000/api/v1/payment/verify",
              {
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
              },
              { withCredentials: true }
            );

            if (verifyRes.contractAddress) {
              toast.success(
                `✅ Payment Verified! Contract deployed at ${verifyRes.contractAddress}`
              );
            } else {
              toast.success("✅ Payment verified successfully");
            }
          } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Error verifying payment");
          }
        },
        prefill: {
          name: "Tenant User",
          email: "tenant@example.com",
        },
        theme: { color: "#2563EB" },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Payment initiation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 rounded-xl bg-gray-100 shadow-md max-w-md mx-auto mt-4">
      <h3 className="text-xl font-semibold mb-2 text-gray-800">Pay & Create Contract</h3>
      <p className="text-sm text-gray-600 mb-3">
        Complete payment securely — a blockchain contract will be auto-created on Sepolia after
        successful payment.
      </p>

      <button
        disabled={loading}
        onClick={handlePayment}
        className={`px-5 py-2.5 rounded-lg font-semibold ${
          loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        } text-white w-full`}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default PaymentFlow;
