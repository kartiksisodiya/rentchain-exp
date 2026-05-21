import Booking from "../models/Booking.js";
import { calculateRefund } from "../utils/damageCalculator.js";

/* =========================================
   TENANT BOOKINGS
========================================= */
export const getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      tenantId: req.user._id,
    })
      .populate("propertyId")
      .populate("landlordId", "name email");

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    console.log("BOOKING ERROR =", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   LANDLORD BOOKINGS
========================================= */
export const getLandlordBookings = async (
  req,
  res
) => {
  try {

    const bookings = await Booking.find({
      landlordId: req.user._id,
    })
      .populate("propertyId")
      .populate("tenantId", "name email");

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    console.log(
      "LANDLORD BOOKINGS ERROR =",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   TENANT SIGN LEASE
========================================= */
export const tenantSignLease = async (
  req,
  res
) => {
  try {

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Only tenant can sign
    if (
      booking.tenantId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    booking.tenantSigned = true;
    booking.tenantSignedAt = new Date();

    // Activate if both signed
    if (
      booking.tenantSigned &&
      booking.landlordSigned
    ) {
      booking.status = "active";
    } else {
      booking.status = "signed";
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Tenant signed lease",
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   LANDLORD SIGN LEASE
========================================= */
export const landlordSignLease = async (
  req,
  res
) => {
  try {

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Only landlord can sign
    if (
      booking.landlordId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    booking.landlordSigned = true;
    booking.landlordSignedAt = new Date();

    // Activate if both signed
    if (
      booking.tenantSigned &&
      booking.landlordSigned
    ) {
      booking.status = "active";
    } else {
      booking.status = "signed";
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Landlord signed lease",
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   REPORT DAMAGE
========================================= */
export const reportDamage = async (
  req,
  res
) => {
  try {

    const {
      damageLevel,
      damageDescription,
      estimatedRepairCost,
    } = req.body;

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Only landlord can report damage
    if (
      booking.landlordId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    booking.damageLevel = damageLevel;

    booking.damageDescription =
      damageDescription;

    booking.estimatedRepairCost =
      estimatedRepairCost || 0;

    // Calculate refund automatically
    const refund = calculateRefund(
      booking.depositINR,
      damageLevel
    );

    booking.refundAmount = refund;

    if (damageLevel !== "none") {
      booking.status = "disputed";
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Damage reported",
      refundAmount: refund,
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   COMPLETE LEASE
========================================= */
export const completeLease = async (
  req,
  res
) => {
  try {

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      booking.landlordId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    booking.status = "completed";

    // Full refund if no damage
    if (booking.damageLevel === "none") {
      booking.refundAmount =
        booking.depositINR;
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Lease completed",
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   RAISE DISPUTE
========================================= */
export const raiseDispute = async (
  req,
  res
) => {
  try {

    const { disputeReason } = req.body;

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.disputeRaised = true;

    booking.disputeReason =
      disputeReason;

    booking.status = "disputed";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Dispute raised",
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================================
   RELEASE REFUND
========================================= */
export const releaseRefund = async (
  req,
  res
) => {
  try {

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      booking.landlordId.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Smart contract refund logic would go here

    booking.status = "ended";

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Refund released",
      refundAmount:
        booking.refundAmount,
      booking,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};