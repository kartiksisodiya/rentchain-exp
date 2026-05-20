import Property from "../models/Property.js";
import mongoose from "mongoose";

/* 🏠 Create Property (Landlord only) */
export const createProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      pricePerMonth,
      location,
      address,
      propertyType,
      listingType,
      bedrooms,
      bathrooms,
      images,
    } = req.body;

    const property = await Property.create({
      title,
      description,
      pricePerMonth,
      location,
      address,
      propertyType,
      listingType,
      bedrooms,
      bathrooms,
      images,
      landlord: req.user._id,
    });

    res.status(201).json({
      success: true,
      property,
    });
  } catch (err) {
    console.error("CREATE PROPERTY ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ✏️ Update Property */
export const updateProperty = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
    }

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (
      property.landlord.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.json({
      success: true,
      updated,
    });
  } catch (err) {
    console.error("UPDATE PROPERTY ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* 🗑️ Delete Property */
export const deleteProperty = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
    }

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (
      property.landlord.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    await property.deleteOne();

    res.json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (err) {
    console.error("DELETE PROPERTY ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* 📋 Get All Properties */
export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find({
      status: "approved",
    }).populate("landlord", "name email");

    res.json({
      success: true,
      properties,
    });
  } catch (err) {
    console.error("GET PROPERTIES ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* 🧑‍💼 Approve / Reject (Admin only) */
export const updatePropertyStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can approve or reject.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
    }

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found.",
      });
    }

    property.status = req.body.status;

    await property.save();

    res.json({
      success: true,
      message: `Property ${req.body.status}.`,
    });
  } catch (err) {
    console.error("UPDATE STATUS ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};