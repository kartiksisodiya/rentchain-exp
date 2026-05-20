import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminSettlement() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:4000/api/v1/admin/payments", { withCredentials: true });
      setPayments(res.data.payments || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  const markSettled = async (paymentId) => {
    if (!window.confirm("Mark as settled? (This is admin manual action)")) return;
    try {
      await axios.post(`http://localhost:4000/api/v1/admin/settle`, { paymentId }, { withCredentials: true });
      toast.success("Marked settled");
      loadPayments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Settle failed");
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Admin Settlement</h2>
      {payments.length === 0 ? (
        <p>No payments pending settlement.</p>
      ) : (
        <div className="space-y-4">
          {payments.map((p) => (
            <div key={p._id} className="p-4 border rounded flex justify-between items-center bg-gray-50">
              <div>
                <div className="font-semibold">{p.propertyTitle || "Property"}</div>
                <div className="text-sm text-gray-600">Booking: {p.bookingId || "—"} • Tenant: {p.tenantName || p.tenantEmail}</div>
                <div className="text-xs text-gray-500">Payment ID: {p.razorpayPaymentId || p.razorpay_payment_id}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">₹ { (p.amount / 100) || p.amount }</div>
                <div className="text-xs text-gray-500 mb-2">{new Date(p.paidAt).toLocaleString()}</div>
                <div className="flex gap-2 justify-end">
                  <button onClick={() => markSettled(p._id)} className="px-3 py-1 bg-green-600 text-white rounded">Mark Settled</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
