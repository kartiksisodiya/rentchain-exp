import mongoose from "mongoose";
import Appointment from "../models/Appointment.js";
import Property from "../models/Property.js";

/* ------------------------------
 📅 Book Appointment
------------------------------ */
export const bookAppointment = async (req, res) => {
  try {
    const { propertyId, userId, time } = req.body;

    if (!propertyId || !userId || !time)
      return res.status(400).json({ message: "All fields are required." });

    if (!mongoose.Types.ObjectId.isValid(propertyId))
      return res.status(400).json({ message: "Invalid property ID format." });

    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: "Property not found." });

    const existing = await Appointment.findOne({ propertyId, userId, time });
    if (existing)
      return res.status(400).json({
        message: "You already booked this property for the selected time.",
      });

    const appointment = new Appointment({ propertyId, userId, time, status: "Pending" });
    await appointment.save();

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      appointment,
    });
  } catch (err) {
    console.error("Booking Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

/* ------------------------------
 👤 Get User Appointments
------------------------------ */
export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.params.userId })
      .populate("propertyId", "title location price owner")
      .sort({ createdAt: -1 });

    if (!appointments.length)
      return res.status(404).json({ message: "No appointments found." });

    res.json({ success: true, appointments });
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ------------------------------
 🏠 Get Property Appointments
------------------------------ */
export const getPropertyAppointments = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.propertyId))
      return res.status(400).json({ message: "Invalid property ID format." });

    const appointments = await Appointment.find({ propertyId: req.params.propertyId })
      .populate("userId", "name email")
      .sort({ time: 1 });

    res.json({ success: true, appointments });
  } catch (err) {
    console.error("Fetch Property Appointments Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ------------------------------
 ❌ Cancel Appointment
------------------------------ */
export const cancelAppointment = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return res.status(400).json({ message: "Invalid appointment ID format." });

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found." });

    await appointment.deleteOne();

    res.json({ success: true, message: "Appointment cancelled successfully." });
  } catch (err) {
    console.error("Cancel Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
