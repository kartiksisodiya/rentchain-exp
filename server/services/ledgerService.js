// server/services/ledgerService.js

/**
 * This is a placeholder / stub service.
 * Since you're NOT using blockchain payments (INR only),
 * we only store a ledger event or return a dummy result.
 *
 * Your payment flow remains Razorpay only.
 */

export async function recordPaymentOnChain(paymentId, amountINR, tenantId, landlordId) {
  try {
    // You can log this into DB in the future if needed.
    console.log("🔗 Ledger Service Called:");
    console.log({
      paymentId,
      amountINR,
      tenantId,
      landlordId,
      note: "Blockchain disabled — this is a virtual ledger entry only.",
    });

    // return mock tx hash
    return {
      success: true,
      txHash: "offline-ledger-hash-" + Date.now(),
    };
  } catch (err) {
    console.error("Ledger Error:", err);
    return { success: false, error: err.message };
  }
}
