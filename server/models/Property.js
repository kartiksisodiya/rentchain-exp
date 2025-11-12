import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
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

    // ✅ Link property to landlord
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ Optional approval system for admin
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// ✅ Index for faster landlord filtering
propertySchema.index({ landlord: 1 });

const Property = mongoose.model("Property", propertySchema);
export default Property;
