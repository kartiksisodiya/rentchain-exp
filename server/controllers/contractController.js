// controllers/contractController.js
import Web3 from "web3";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import Payment from "../models/Payment.js";

dotenv.config();

// -----------------------------------------
// 🚀 Load Blockchain ENV Variables (optional)
// -----------------------------------------
const INFURA_URL = process.env.INFURA_RPC_URL;
const ADMIN_PK = process.env.ADMIN_PRIVATE_KEY;

// Important: DO NOT crash the server on missing env vars
if (!INFURA_URL) {
  console.warn("⚠️ INFURA_RPC_URL missing — blockchain deployment disabled.");
}
if (!ADMIN_PK) {
  console.warn("⚠️ ADMIN_PRIVATE_KEY missing — contract functions may not work.");
}

// Web3 instance (only if RPC exists)
let web3 = null;
if (INFURA_URL) {
  web3 = new Web3(new Web3.providers.HttpProvider(INFURA_URL));
}

// -----------------------------------------
// 🚀 Load ABI (optional)
// -----------------------------------------
const ABI_PATH = path.join(process.cwd(), "abi", "RentalEscrow.json");

let RENTAL_ABI = null;
try {
  if (fs.existsSync(ABI_PATH)) {
    RENTAL_ABI = JSON.parse(fs.readFileSync(ABI_PATH, "utf8"));
  } else {
    console.warn("⚠️ ABI file not found at:", ABI_PATH);
  }
} catch (err) {
  console.warn("⚠️ Failed to load ABI:", err.message);
}

// -----------------------------------------
// 🚀 Deploy Smart Contract (safe version)
// -----------------------------------------
export const deployContract = async (req, res) => {
  try {
    // Prevent use if blockchain isn't configured
    if (!web3 || !INFURA_URL) {
      return res.status(503).json({
        success: false,
        message: "Blockchain not configured. Add INFURA_RPC_URL in config.env.",
      });
    }

    if (!ADMIN_PK) {
      return res.status(503).json({
        success: false,
        message: "ADMIN_PRIVATE_KEY missing. Cannot deploy contract.",
      });
    }

    const { tenantAddress, landlordAddress, paymentId } = req.body;

    if (!tenantAddress || !landlordAddress) {
      return res.status(400).json({
        success: false,
        message: "tenantAddress and landlordAddress required",
      });
    }

    if (!RENTAL_ABI || !process.env.RENTAL_ESCROW_BYTECODE) {
      return res.status(500).json({
        success: false,
        message:
          "Missing ABI or bytecode. Place ABI in /abi and set RENTAL_ESCROW_BYTECODE in env.",
      });
    }

    // Load admin wallet
    const account = web3.eth.accounts.privateKeyToAccount(ADMIN_PK);
    web3.eth.accounts.wallet.add(account);
    web3.eth.defaultAccount = account.address;

    // Deploy contract
    const contract = new web3.eth.Contract(RENTAL_ABI.abi || RENTAL_ABI);

    const deployTx = contract.deploy({
      data: process.env.RENTAL_ESCROW_BYTECODE,
      arguments: [tenantAddress, landlordAddress],
    });

    const gas = await deployTx.estimateGas({ from: account.address });
    const gasPrice = await web3.eth.getGasPrice();

    const deployed = await deployTx.send({
      from: account.address,
      gas,
      gasPrice,
    });

    // Save contract address if tied to payment
    if (paymentId) {
      await Payment.findByIdAndUpdate(
        paymentId,
        { contractAddress: deployed.options.address },
        { new: true }
      );
    }

    return res.json({
      success: true,
      address: deployed.options.address,
      txHash: deployed.transactionHash,
    });
  } catch (error) {
    console.error("deployContract error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// -----------------------------------------
// 🚀 Get Contract Balance (safe version)
// -----------------------------------------
export const getContractBalance = async (req, res) => {
  try {
    if (!web3) {
      return res.status(503).json({
        success: false,
        message: "Blockchain not configured.",
      });
    }

    const { contractAddress } = req.params;
    if (!contractAddress) {
      return res.status(400).json({ message: "contractAddress required" });
    }

    const balance = await web3.eth.getBalance(contractAddress);
    return res.json({
      success: true,
      balance: web3.utils.fromWei(balance, "ether"),
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
