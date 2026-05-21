import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    // Property Info
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },

    // Tenant Info
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Landlord Info
    landlordId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Lease Dates
    startDate: {
      type: Date,
      default: Date.now,
    },

    monthsBooked: {
      type: Number,
      default: 1,
    },

    leaseEndDate: {
      type: Date,
    },

    // Financials
    rentTotalINR: {
      type: Number,
      required: true,
    },

    depositINR: {
      type: Number,
      required: true,
    },

    refundAmount: {
      type: Number,
      default: 0,
    },

    // Payment Reference
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      required: true,
    },

    // Lease Terms
    leaseTerms: {
      smokingAllowed: {
        type: Boolean,
        default: false,
      },

      petsAllowed: {
        type: Boolean,
        default: false,
      },

      lateFeePercent: {
        type: Number,
        default: 5,
      },

      maintenanceResponsibility: {
        type: String,
        default: "landlord",
      },

      utilityResponsibility: {
        type: String,
        default: "tenant",
      },

      guestPolicy: {
        type: String,
        default: "Guests allowed up to 7 days",
      },
    },

    // Damage Refund Rules
    damagePolicy: {
      noDamageRefundPercent: {
        type: Number,
        default: 100,
      },

      minorDamageRefundPercent: {
        type: Number,
        default: 90,
      },

      moderateDamageRefundPercent: {
        type: Number,
        default: 60,
      },

      severeDamageRefundPercent: {
        type: Number,
        default: 20,
      },
    },

    // Lease Signing
    tenantSigned: {
      type: Boolean,
      default: false,
    },

    landlordSigned: {
      type: Boolean,
      default: false,
    },

    tenantSignedAt: {
      type: Date,
    },

    landlordSignedAt: {
      type: Date,
    },

    // Blockchain
    contractAddress: {
      type: String,
    },

    deploymentTxHash: {
      type: String,
    },

    escrowTxHash: {
      type: String,
    },

    ledgerTxHash: {
      type: String,
    },

    // PDF Lease Agreement
    leasePdfUrl: {
      type: String,
    },

    // Damage Reporting
    damageLevel: {
      type: String,
      enum: [
        "none",
        "minor",
        "moderate",
        "severe",
      ],
      default: "none",
    },

    damageDescription: {
      type: String,
    },

    damageEvidenceImages: [
      {
        type: String,
      },
    ],

    estimatedRepairCost: {
      type: Number,
      default: 0,
    },

    // Dispute System
    disputeRaised: {
      type: Boolean,
      default: false,
    },

    disputeReason: {
      type: String,
    },

    // Booking / Lease Status
    status: {
      type: String,
      enum: [
        "pending",
        "signed",
        "active",
        "completed",
        "disputed",
        "cancelled",
        "ended",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// Auto-calculate lease end date
BookingSchema.pre("save", function (next) {
  if (this.startDate && this.monthsBooked) {
    const end = new Date(this.startDate);

    end.setMonth(
      end.getMonth() + this.monthsBooked
    );

    this.leaseEndDate = end;
  }

  next();
});

const Booking = mongoose.model(
  "Booking",
  BookingSchema
);

export default Booking;