import Property from "../models/Property.js";
import mongoose from "mongoose";

/* 🏠 Create Property (Landlord only) */
export const createProperty = async (req, res) => {
  try {
    const { title, description, price, location, address, propertyType, listingType, bedrooms, bathrooms, images } = req.body;

    const property = await Property.create({
      title,
      description,
      price,
      location,
      address,
      propertyType,
      listingType,
      bedrooms,
      bathrooms,
      images,
      landlord: req.user._id,
    });

    res.status(201).json({ success: true, property });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ✏️ Update Property */
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    if (property.landlord.toString() !== req.user._id.toString() && req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });

    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 🗑️ Delete Property */
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    if (property.landlord.toString() !== req.user._id.toString() && req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });

    await property.deleteOne();
    res.json({ success: true, message: "Property deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 📋 Get All Properties */
export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find({ status: "approved" }).populate("landlord", "name email");
    res.json({ success: true, properties });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 🧑‍💼 Approve / Reject (Admin only) */
export const updatePropertyStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Only admin can approve or reject." });

    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found." });

    property.status = req.body.status; // "approved" | "rejected"
    await property.save();

    res.json({ success: true, message: `Property ${req.body.status}.` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
