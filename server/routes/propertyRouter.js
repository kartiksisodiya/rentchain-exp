import express from "express";
import Property from "../models/Property.js";
import multer from "multer";
import path from "path";
import { isAuthenticated, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

// ============================
// 🔧 Multer Setup
// ============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ============================
// 🏠 GET — All Properties (Public + Tenant)
// ============================
router.get("/", async (req, res, next) => {
  try {
    const properties = await Property.find()
      .sort({ createdAt: -1 })
      .populate("landlord", "name email role");
    res.json({ properties });
  } catch (err) {
    next(err);
  }
});

// ============================
// 🧍‍♂️ GET — Landlord’s Own Properties
// ============================
router.get(
  "/my",
  isAuthenticated,
  authorizeRoles("landlord", "admin"),
  async (req, res) => {
    try {
      const query = req.user.role === "admin" ? {} : { landlord: req.user._id };
      const properties = await Property.find(query)
        .sort({ createdAt: -1 })
        .populate("landlord", "name email");
      res.json({ properties });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error fetching landlord properties" });
    }
  }
);

// ============================
// ➕ POST — Add New Property (Landlord or Admin Only)
// ============================
router.post(
  "/",
  isAuthenticated,
  authorizeRoles("landlord", "admin"),
  upload.array("images", 5),
  async (req, res) => {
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
      } = req.body;
      const images = req.files ? req.files.map((file) => file.path) : [];

      const property = new Property({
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
        landlord: req.user._id, // ✅ correct field name
      });

      await property.save();
      res
        .status(201)
        .json({ message: "Property created successfully", property });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  }
);

// ============================
// ✏️ PUT — Update Property (Landlord or Admin)
// ============================
router.put(
  "/:id",
  isAuthenticated,
  authorizeRoles("landlord", "admin"),
  async (req, res) => {
    try {
      const property = await Property.findById(req.params.id);
      if (!property) return res.status(404).json({ error: "Property not found" });

      if (
        req.user.role !== "admin" &&
        property.landlord.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      Object.assign(property, req.body);
      await property.save();
      res.json({ message: "Property updated successfully", property });
    } catch (err) {
      res.status(500).json({ error: "Error updating property" });
    }
  }
);

// ============================
// ❌ DELETE — Remove Property (Landlord or Admin)
// ============================
router.delete(
  "/:id",
  isAuthenticated,
  authorizeRoles("landlord", "admin"),
  async (req, res) => {
    try {
      const property = await Property.findById(req.params.id);
      if (!property) return res.status(404).json({ error: "Property not found" });

      if (
        req.user.role !== "admin" &&
        property.landlord.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      await property.deleteOne();
      res.json({ message: "Property deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: "Error deleting property" });
    }
  }
);

export default router;
