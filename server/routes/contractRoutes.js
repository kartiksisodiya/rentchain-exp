// routes/contractRoutes.js
import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import { deployContract, getContractBalance } from "../controllers/contractController.js";

const router = express.Router();

// Deploy a new escrow contract instance (admin or landlord can call)
router.post("/create", isAuthenticated, deployContract);

// Get balance (public)
router.get("/:contractAddress/balance", getContractBalance);

export default router;
