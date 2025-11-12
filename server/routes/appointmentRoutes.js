import express from "express";
import {
  bookAppointment,
  getUserAppointments,
  getPropertyAppointments,
  cancelAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book", bookAppointment);
router.get("/user/:userId", getUserAppointments);
router.get("/property/:propertyId", getPropertyAppointments);
router.delete("/:id", cancelAppointment);

export default router;
