import express from "express";

import {
  getMyBookings,
  getLandlordBookings,
  tenantSignLease,
  landlordSignLease,
  reportDamage,
  completeLease,
  raiseDispute,
  releaseRefund,
} from "../controllers/bookingController.js";

import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

/* =========================================
   BOOKING FETCH ROUTES
========================================= */

// Tenant bookings
router.get(
  "/my",
  isAuthenticated,
  getMyBookings
);

// Landlord bookings
router.get(
  "/landlord",
  isAuthenticated,
  getLandlordBookings
);

/* =========================================
   LEASE SIGNING ROUTES
========================================= */

// Tenant signs lease
router.put(
  "/:id/tenant-sign",
  isAuthenticated,
  tenantSignLease
);

// Landlord signs lease
router.put(
  "/:id/landlord-sign",
  isAuthenticated,
  landlordSignLease
);

/* =========================================
   DAMAGE & DISPUTE ROUTES
========================================= */

// Landlord reports damage
router.put(
  "/:id/report-damage",
  isAuthenticated,
  reportDamage
);

// Tenant or landlord raises dispute
router.put(
  "/:id/dispute",
  isAuthenticated,
  raiseDispute
);

/* =========================================
   LEASE COMPLETION
========================================= */

// Complete lease
router.put(
  "/:id/complete",
  isAuthenticated,
  completeLease
);

// Release refund
router.put(
  "/:id/release-refund",
  isAuthenticated,
  releaseRefund
);

export default router;