import express from "express";
import { isAuthenticated, authorizeRoles } from "../middlewares/auth.js";
import Property from "../models/Property.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// ================================
// 🏠 GET — Landlord’s Properties
// ================================
router.get("/properties", isAuthenticated, authorizeRoles("landlord"), async (req, res) => {
  try {
    const properties = await Property.find({ landlordId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, properties });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching properties" });
  }
});

// ================================
// ➕ POST — Add New Property
// ================================
router.post("/properties", isAuthenticated, authorizeRoles("landlord"), async (req, res) => {
  try {
    const property = new Property({ ...req.body, landlordId: req.user._id });
    await property.save();
    res.status(201).json({ success: true, message: "Property added successfully", property });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error adding property" });
  }
});

// ================================
// ✏️ PUT — Update Property
// ================================
router.put("/properties/:id", isAuthenticated, authorizeRoles("landlord"), async (req, res) => {
  try {
    const property = await Property.findOne({ _id: req.params.id, landlordId: req.user._id });
    if (!property) return res.status(404).json({ success: false, message: "Property not found" });

    Object.assign(property, req.body);
    await property.save();
    res.status(200).json({ success: true, message: "Property updated successfully", property });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating property" });
  }
});

// ================================
// ❌ DELETE — Remove Property
// ================================
router.delete("/properties/:id", isAuthenticated, authorizeRoles("landlord"), async (req, res) => {
  try {
    const property = await Property.findOne({ _id: req.params.id, landlordId: req.user._id });
    if (!property) return res.status(404).json({ success: false, message: "Property not found" });

    await property.deleteOne();
    res.status(200).json({ success: true, message: "Property deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting property" });
  }
});

// ================================
// 📅 GET — Appointments for Landlord’s Properties
// ================================
router.get("/appointments", isAuthenticated, authorizeRoles("landlord"), async (req, res) => {
  try {
    const appointments = await Appointment.find({ landlordId: req.user._id })
      .populate("propertyId", "title location")
      .populate("tenantId", "name email phone");
    res.status(200).json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching appointments" });
  }
});

export default router;
