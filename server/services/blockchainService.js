import Web3 from "web3";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

/* =========================================
   WEB3 SETUP
========================================= */

const INFURA_URL =
  process.env.INFURA_RPC_URL;

const ADMIN_PK =
  process.env.ADMIN_PRIVATE_KEY;

let web3 = null;

if (INFURA_URL) {

  web3 = new Web3(
    new Web3.providers.HttpProvider(
      INFURA_URL
    )
  );
}

/* =========================================
   LOAD ABI
========================================= */

const ABI_PATH = path.join(
  process.cwd(),
  "abi",
  "RentalEscrow.json"
);

let RENTAL_ABI = null;

try {

  if (fs.existsSync(ABI_PATH)) {

    RENTAL_ABI = JSON.parse(
      fs.readFileSync(
        ABI_PATH,
        "utf8"
      )
    );
  }

} catch (err) {

  console.log(
    "ABI LOAD ERROR",
    err
  );
}

/* =========================================
   DEPLOY RENTAL CONTRACT
========================================= */

export const deployRentalContract =
  async (
    tenantAddress,
    landlordAddress
  ) => {

    try {

      if (!web3) {

        throw new Error(
          "Blockchain not configured"
        );
      }

      if (!ADMIN_PK) {

        throw new Error(
          "ADMIN_PRIVATE_KEY missing"
        );
      }

      // Admin Wallet
      const account =
        web3.eth.accounts.privateKeyToAccount(
          ADMIN_PK
        );

      web3.eth.accounts.wallet.add(
        account
      );

      web3.eth.defaultAccount =
        account.address;

      // Contract
      const contract =
        new web3.eth.Contract(
          RENTAL_ABI.abi ||
            RENTAL_ABI
        );

      // Deploy
      const deployTx =
        contract.deploy({
          data: process.env
            .RENTAL_ESCROW_BYTECODE,

          arguments: [
            tenantAddress,
            landlordAddress,
          ],
        });

      // Estimate Gas
      const gas =
        await deployTx.estimateGas({
          from: account.address,
        });

      const gasPrice =
        await web3.eth.getGasPrice();

      // Send
      const deployed =
        await deployTx.send({
          from: account.address,
          gas,
          gasPrice,
        });

      return {
        success: true,

        contractAddress:
          deployed.options.address,

        txHash:
          deployed.transactionHash,
      };

    } catch (error) {

      console.log(
        "BLOCKCHAIN DEPLOY ERROR",
        error
      );

      return {
        success: false,
        error:
          error.message,
      };
    }
  };