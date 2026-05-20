// import Razorpay from "razorpay";
// import crypto from "crypto";
// import Payment from "../models/Payment.js";
// import Property from "../models/Property.js";
// import Web3 from "web3";
// import fs from "fs";
// import path from "path";

// /* ======================================================
//    🧩 Initialize Razorpay Instance
// ====================================================== */
// function getRazorpayInstance() {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET;

//   if (!keyId || !keySecret) {
//     console.error("⚠️ Razorpay keys missing in environment variables");
//     return null;
//   }

//   return new Razorpay({
//     key_id: keyId,
//     key_secret: keySecret,
//   });
// }

// /* ======================================================
//    🔹 CREATE ORDER
// ====================================================== */
// export const createOrder = async (req, res) => {
//   try {
//     const { propertyId, type } = req.body;
//     if (!propertyId || !type)
//       return res.status(400).json({ success: false, message: "Property ID and type required" });

//     const rzp = getRazorpayInstance();
//     if (!rzp)
//       return res.status(500).json({ success: false, message: "Razorpay keys missing" });

//     const property = await Property.findById(propertyId).populate("landlord");
//     if (!property)
//       return res.status(404).json({ success: false, message: "Property not found" });

//     const price = Number(String(property.price).replace(/[₹,\s]/g, "")) || 0;
//     const amount = type === "security" ? price * 2 : price;

//     const order = await rzp.orders.create({
//       amount: Math.round(amount * 100),
//       currency: "INR",
//       receipt: `txn_${Date.now()}`,
//     });

//     const payment = await Payment.create({
//       userId: req.user._id,
//       propertyId,
//       amount,
//       paymentType: type,
//       recipientRole: type === "security" ? "admin" : "landlord",
//       razorpayOrderId: order.id,
//       status: "pending",
//     });

//     res.status(201).json({
//       success: true,
//       key: process.env.RAZORPAY_KEY_ID,
//       orderId: order.id,
//       amount,
//       paymentId: payment._id,
//     });
//   } catch (error) {
//     console.error("❌ Error creating order:", error);
//     res.status(500).json({ success: false, message: "Payment initiation failed" });
//   }
// };

// /* ======================================================
//    🔹 VERIFY PAYMENT + AUTO-DEPLOY SMART CONTRACT
// ====================================================== */
// export const verifyPayment = async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
//       return res.status(400).json({ success: false, message: "Missing fields" });

//     const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_SECRET;
//     const expectedSignature = crypto
//       .createHmac("sha256", keySecret)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id }).populate({
//       path: "propertyId",
//       populate: { path: "landlord", select: "email" },
//     });

//     if (!payment)
//       return res.status(404).json({ success: false, message: "Payment record not found" });

//     if (expectedSignature !== razorpay_signature) {
//       payment.status = "failed";
//       await payment.save();
//       return res.status(400).json({ success: false, message: "Invalid signature" });
//     }

//     // ✅ Payment Verified
//     payment.status = "paid";
//     payment.razorpayPaymentId = razorpay_payment_id;
//     payment.razorpaySignature = razorpay_signature;
//     await payment.save();

//     /* ======================================================
//        🚀 AUTO-DEPLOY SMART CONTRACT (Sepolia)
//     ======================================================= */
//     const INFURA_URL = process.env.INFURA_RPC_URL;
//     const ADMIN_PK = process.env.ADMIN_PRIVATE_KEY;
//     if (!INFURA_URL || !ADMIN_PK) {
//       console.warn("⚠️ Blockchain config missing — skipping contract deployment");
//       return res.json({ success: true, message: "Payment verified (no blockchain configured)", payment });
//     }

//     const web3 = new Web3(new Web3.providers.HttpProvider(INFURA_URL));
//     const account = web3.eth.accounts.privateKeyToAccount(ADMIN_PK);
//     web3.eth.accounts.wallet.add(account);
//     web3.eth.defaultAccount = account.address;

//     // Load compiled contract ABI
//     const ABI_PATH = path.join(process.cwd(), "abi", "RentalEscrow.json");
//     const CONTRACT_ABI = JSON.parse(fs.readFileSync(ABI_PATH, "utf8"));
//     const bytecode = process.env.RENTAL_ESCROW_BYTECODE;

//     // Get tenant / landlord test addresses (for now, mock)
//     const tenantAddress = process.env.TENANT_TEST_ADDRESS || account.address;
//     const landlordAddress = process.env.LANDLORD_TEST_ADDRESS || account.address;

//     const contract = new web3.eth.Contract(CONTRACT_ABI.abi || CONTRACT_ABI);
//     const deployTx = contract.deploy({
//       data: bytecode,
//       arguments: [tenantAddress, landlordAddress],
//     });

//     const gas = await deployTx.estimateGas({ from: account.address });
//     const gasPrice = await web3.eth.getGasPrice();
//     const deployed = await deployTx.send({ from: account.address, gas, gasPrice });

//     payment.contractAddress = deployed.options.address;
//     await payment.save();

//     console.log("✅ Deployed Smart Contract:", deployed.options.address);

//     res.json({
//       success: true,
//       message: "Payment verified & contract deployed",
//       contractAddress: deployed.options.address,
//       payment,
//     });
//   } catch (error) {
//     console.error("❌ Verify Payment Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ======================================================
//    🔹 PAYMENT HISTORY
// ====================================================== */
// export const getPaymentHistory = async (req, res) => {
//   try {
//     const query =
//       req.user.role === "admin"
//         ? {}
//         : req.user.role === "landlord"
//         ? { recipientRole: "landlord" }
//         : { userId: req.user._id };

//     const payments = await Payment.find(query)
//       .populate("propertyId", "title location price")
//       .sort({ createdAt: -1 });

//     res.status(200).json({ success: true, payments });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Failed to fetch payment history" });
//   }
// };

// /* ======================================================
//    🔹 SINGLE PAYMENT DETAILS
// ====================================================== */
// export const getPaymentById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const payment = await Payment.findById(id)
//       .populate("propertyId", "title location")
//       .populate("userId", "name email role");

//     if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });

//     res.json({ success: true, payment });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Error fetching payment" });
//   }
// };
// controllers/paymentController.js
// controllers/paymentController.js
import crypto from "crypto";
import Payment from "../models/Payment.js";
import Property from "../models/Property.js";
import Booking from "../models/Booking.js";
import { getRazorpay } from "../utils/razorpayInstance.js";

// =========================================================
// 1️⃣ CREATE RAZORPAY ORDER (ONLY FOR REAL LISTED PROPERTIES)
// =========================================================
export const createOrder = async (req, res) => {
  try {
    const { propertyId, months = 1 } = req.body;

    if (!propertyId)
      return res.status(400).json({ success: false, message: "propertyId required" });

    // Must be a valid MongoDB ObjectId
    const property = await Property.findById(propertyId).populate("landlord");

    if (!property)
      return res.status(404).json({ success: false, message: "Property not found" });

    // Months validation
    const monthsNum = Math.max(1, Number(months));

    // Compute rent + deposit
    const rentPerMonth = Number(property.pricePerMonth);
    const deposit = Number(property.securityDeposit || rentPerMonth);

    const rentTotal = rentPerMonth * monthsNum;
    const totalINR = rentTotal + deposit;

    const amountPaise = Math.round(totalINR * 100);

    const rzp = getRazorpay();
    if (!rzp)
      return res.status(500).json({ success: false, message: "Razorpay instance error" });

    // Create Razorpay Order
    const order = await rzp.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `booking_${Date.now()}`,
    });

    // Save payment record
    const payment = await Payment.create({
      userId: req.user._id,
      propertyId,
      amount: totalINR,
      paymentType: "move_in",
      razorpayOrderId: order.id,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amountPaise,
      months: monthsNum,
      paymentId: payment._id,
    });

  } catch (err) {
    console.error("createOrder error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};


// =========================================================
// 2️⃣ VERIFY PAYMENT
// =========================================================
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      propertyId,
      months,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
      return res.status(400).json({ success: false, message: "Missing fields" });

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    const generatedHash = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedHash !== razorpay_signature) {
      // Mark failed if exists
      const failedPayment = await Payment.findOne({ razorpayOrderId: razorpay_order_id });
      if (failedPayment) {
        failedPayment.status = "failed";
        await failedPayment.save();
      }
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }

    // Mark payment as PAID
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        status: "paid",
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      },
      { new: true }
    );

    if (!payment)
      return res.status(404).json({ success: false, message: "Payment record not found" });

    // Fetch property
    const property = await Property.findById(propertyId).populate("landlord");
    if (!property)
      return res.status(404).json({ success: false, message: "Property not found" });

    const monthsNum = Math.max(1, Number(months));
    const rentTotal = Number(property.pricePerMonth) * monthsNum;
    const deposit = Number(property.securityDeposit || property.pricePerMonth);

    // Create booking
    const booking = await Booking.create({
      propertyId: property._id,
      tenantId: req.user._id,
      landlordId: property.landlord._id,
      monthsBooked: monthsNum,
      rentTotalINR: rentTotal,
      depositINR: deposit,
      paymentId: payment._id,
      status: "active",
      startDate: new Date(),
    });

    return res.json({
      success: true,
      message: "Payment verified, booking created",
      payment,
      booking,
    });

  } catch (err) {
    console.error("verifyPayment error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
