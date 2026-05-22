
import React from "react";

import axios from "axios";

import Web3 from "web3";

import {
  RENTAL_ESCROW_ABI,
} from "../contracts/RentalEscrowABI";

const PaymentButtons = ({
  property,
  months = 1,
}) => {

  /* =========================================
     NORMAL RAZORPAY PAYMENT
  ========================================= */
  const handlePayment =
    async (
      paymentType
    ) => {

      try {

        // Create Order
        const orderRes =
          await axios.post(
            "http://localhost:4000/api/v1/payment/create-order",
            {
              propertyId:
                property._id,

              months,
            },
            {
              withCredentials: true,
            }
          );

        const {
          orderId,
          amountPaise,
          key,
        } =
          orderRes.data;

        // Razorpay popup
        const options = {

          key,

          amount:
            amountPaise,

          currency:
            "INR",

          name:
            "RentChain",

          description:
            paymentType ===
            "security"
              ? "Security Deposit"
              : "Rent Payment",

          order_id:
            orderId,

          handler:
            async (
              response
            ) => {

              try {

                const verifyRes =
                  await axios.post(
                    "http://localhost:4000/api/v1/payment/verify",
                    {
                      razorpay_order_id:
                        response.razorpay_order_id,

                      razorpay_payment_id:
                        response.razorpay_payment_id,

                      razorpay_signature:
                        response.razorpay_signature,

                      propertyId:
                        property._id,

                      months,
                    },
                    {
                      withCredentials: true,
                    }
                  );

                console.log(
                  "PAYMENT VERIFIED",
                  verifyRes.data
                );

                alert(
                  "Payment successful & booking created"
                );

              } catch (error) {

                console.error(
                  error
                );

                alert(
                  "Payment verification failed"
                );
              }
            },

          theme: {
            color:
              "#7c3aed",
          },
        };

        const razor =
          new window.Razorpay(
            options
          );

        razor.open();

      } catch (error) {

        console.error(error);

        alert(
          "Payment failed"
        );
      }
    };

  /* =========================================
     BLOCKCHAIN ESCROW PAYMENT
  ========================================= */
  const handleBlockchainDeposit =
    async () => {

      try {

        if (
          !window.ethereum
        ) {

          alert(
            "MetaMask not installed"
          );

          return;
        }

        // Connect Wallet
        const accounts =
          await window.ethereum.request(
            {
              method:
                "eth_requestAccounts",
            }
          );

        const wallet =
          accounts[0];

        // Web3
        const web3 =
          new Web3(
            window.ethereum
          );

        // Validate Contract
        if (
          !property.contractAddress
        ) {

          alert(
            "Escrow contract not deployed yet"
          );

          return;
        }

        // Contract
        const contract =
          new web3.eth.Contract(
            RENTAL_ESCROW_ABI,
            property.contractAddress
          );

        // Example ETH amount
        // Replace with dynamic conversion later
        const depositETH =
          "0.01";

        const valueWei =
          web3.utils.toWei(
            depositETH,
            "ether"
          );

        // REAL BLOCKCHAIN ESCROW DEPOSIT
        const tx =
          await contract.methods
            .deposit()
            .send({
              from: wallet,
              value:
                valueWei,
            });

        console.log(
          "ESCROW DEPOSIT SUCCESS",
          tx
        );

        alert(
          "Deposit locked in blockchain escrow"
        );

      } catch (error) {

        console.error(error);

        alert(
          "Blockchain escrow payment failed"
        );
      }
    };

  return (
    <div className="flex flex-col gap-4 mt-6">

      {/* NORMAL PAYMENTS */}
      <div className="flex gap-3 justify-center">

        {/* SECURITY */}
        <button
          onClick={() =>
            handlePayment(
              "security"
            )
          }
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Pay Security Deposit
        </button>

        {/* RENT */}
        <button
          onClick={() =>
            handlePayment(
              "rent"
            )
          }
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Pay Rent
        </button>

      </div>

      {/* WEB3 ESCROW */}
      <button
        onClick={
          handleBlockchainDeposit
        }
        className="bg-black text-white px-4 py-3 rounded hover:bg-gray-900"
      >
        Pay Deposit On-Chain (Escrow)
      </button>

    </div>
  );
};

export default PaymentButtons;

