import express from "express";
import {
  createRequest,
  getLandlordRequests,
} from "../controllers/requestController.js";

import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

/* Tenant sends request */
router.post("/", isAuthenticated, createRequest);

/* Landlord fetches requests */
router.get("/", isAuthenticated, getLandlordRequests);

export default router;
