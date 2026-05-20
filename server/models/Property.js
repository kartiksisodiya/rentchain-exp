import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    // 🟢 Monthly rent used for payment
    pricePerMonth: { type: Number, required: true }, 

    // 🟢 Deposit amount (default = 1 month rent)
    securityDeposit: { type: Number, default: 0 },

    // ❌ OLD FIELD (you can keep but not used for payment)
    price: { type: Number },

    location: { type: String, required: true },
    address: { type: String },

    propertyType: {
      type: String,
      enum: ["apartment", "house", "studio", "land"],
      default: "apartment",
    },
    listingType: { type: String, enum: ["rent", "sale"], default: "rent" },

    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },

    images: [{ type: String }],

    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

propertySchema.index({ landlord: 1 });

const Property = mongoose.model("Property", propertySchema);

export default Property;
