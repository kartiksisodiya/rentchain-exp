// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function MyBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:4000/api/v1/bookings/my",
//           { withCredentials: true }
//         );

//         setBookings(res.data.bookings || []);
//       } catch (err) {
//         console.error("Failed to fetch bookings", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBookings();
//   }, []);

//   if (loading) {
//     return (
//       <div className="p-6 text-center text-lg">
//         Loading bookings...
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 min-h-screen bg-gray-50">
//       <h1 className="text-4xl font-bold mb-8 text-gray-800">
//         My Bookings
//       </h1>

//       {bookings.length === 0 ? (
//         <p className="text-gray-500 text-lg">
//           No bookings yet.
//         </p>
//       ) : (
//         <div className="grid gap-8">
//           {bookings.map((booking) => (
//             <div
//               key={booking._id}
//               className="bg-white rounded-2xl shadow-lg overflow-hidden border"
//             >

//               {/* Property Image */}
//               <img
//                 src={
//                   booking.propertyId?.images?.[0]
//                     ? booking.propertyId.images[0].startsWith("http")
//                       ? booking.propertyId.images[0]
//                       : `http://localhost:4000/${booking.propertyId.images[0]}`
//                     : "/sample/placeholder.jpg"
//                 }
//                 alt="property"
//                 className="w-full h-72 object-cover"
//               />

//               {/* Content */}
//               <div className="p-6">

//                 {/* Title */}
//                 <h2 className="text-3xl font-bold text-gray-800">
//                   {booking.propertyId?.title}
//                 </h2>

//                 {/* Location */}
//                 <p className="text-gray-500 text-lg mt-2">
//                   📍 {booking.propertyId?.location || "No location"}
//                 </p>

//                 {/* Pricing */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

//                   <div className="bg-gray-100 p-4 rounded-xl">
//                     <p className="text-sm text-gray-500">
//                       Total Rent Paid
//                     </p>

//                     <h3 className="text-2xl font-bold mt-1">
//                       ₹{booking.rentTotalINR}
//                     </h3>
//                   </div>

//                   <div className="bg-gray-100 p-4 rounded-xl">
//                     <p className="text-sm text-gray-500">
//                       Deposit Paid
//                     </p>

//                     <h3 className="text-2xl font-bold mt-1">
//                       ₹{booking.depositINR}
//                     </h3>
//                   </div>

//                 </div>

//                 {/* Booking Details */}
//                 <div className="mt-6 space-y-3 text-lg">

//                   <p>
//                     <span className="font-semibold">
//                       Months Booked:
//                     </span>{" "}
//                     {booking.monthsBooked}
//                   </p>

//                   <p>
//                     <span className="font-semibold">
//                       Status:
//                     </span>

//                     <span className="ml-2 text-green-600 font-bold capitalize">
//                       {booking.status}
//                     </span>
//                   </p>

//                   <p>
//                     <span className="font-semibold">
//                       Landlord:
//                     </span>{" "}
//                     {booking.landlordId?.name || "N/A"}
//                   </p>

//                   <p>
//                     <span className="font-semibold">
//                       Start Date:
//                     </span>{" "}
//                     {new Date(
//                       booking.startDate
//                     ).toLocaleDateString()}
//                   </p>

//                   <p>
//                     <span className="font-semibold">
//                       Booking Created:
//                     </span>{" "}
//                     {new Date(
//                       booking.createdAt
//                     ).toLocaleDateString()}
//                   </p>

//                 </div>

//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import Web3 from "web3";

import {
  RENTAL_ESCROW_ABI,
} from "../contracts/RentalEscrowABI";
export default function MyBookings() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  /* =========================================
     FETCH BOOKINGS
  ========================================= */
  const fetchBookings = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/v1/bookings/my",
        {
          withCredentials: true,
        }
      );

      setBookings(
        res.data.bookings || []
      );

    } catch (err) {

      console.error(
        "Failed to fetch bookings",
        err
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchBookings();

  }, []);

  /* =========================================
     TENANT SIGN LEASE
  ========================================= */
  const handleTenantSign =
  async (booking) => {

    try {

      if (
        !window.ethereum
      ) {

        alert(
          "MetaMask not installed"
        );

        return;
      }

      // Connect wallet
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

      // Contract
      const contract =
        new web3.eth.Contract(
          RENTAL_ESCROW_ABI,
          booking.contractAddress
        );

      // REAL BLOCKCHAIN TRANSACTION
      const tx =
        await contract.methods
          .approve()
          .send({
            from: wallet,
          });

      console.log(
        "ON-CHAIN SIGN SUCCESS",
        tx
      );

      // Backend sync
      const res =
        await axios.put(
          `http://localhost:4000/api/v1/bookings/${booking._id}/tenant-sign`,
          {
            blockchainTxHash:
              tx.transactionHash,
          },
          {
            withCredentials: true,
          }
        );

      alert(
        "Lease signed on blockchain"
      );

      fetchBookings();

    } catch (error) {

      console.error(error);

      alert(
        "Blockchain signing failed"
      );
    }
  };
  /* =========================================
     RAISE DISPUTE
  ========================================= */
  const handleRaiseDispute =
    async (bookingId) => {

      const reason = prompt(
        "Enter dispute reason"
      );

      if (!reason) return;

      try {

        const res =
          await axios.put(
            `http://localhost:4000/api/v1/bookings/${bookingId}/dispute`,
            {
              disputeReason:
                reason,
            },
            {
              withCredentials: true,
            }
          );

        alert(
          res.data.message
        );

        fetchBookings();

      } catch (error) {

        console.error(error);

        alert(
          "Failed to raise dispute"
        );
      }
    };

  if (loading) {

    return (
      <div className="p-6 text-center text-lg">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">

      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        My Bookings
      </h1>

      {bookings.length === 0 ? (

        <p className="text-gray-500 text-lg">
          No bookings yet.
        </p>

      ) : (

        <div className="grid gap-8">

          {bookings.map(
            (booking) => (

              <div
                key={booking._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border"
              >

                {/* PROPERTY IMAGE */}
                <img
                  src={
                    booking
                      .propertyId
                      ?.images?.[0]
                      ? booking
                          .propertyId
                          .images[0]
                          .startsWith(
                            "http"
                          )
                        ? booking
                            .propertyId
                            .images[0]
                        : `http://localhost:4000/${booking.propertyId.images[0]}`
                      : "/sample/placeholder.jpg"
                  }
                  alt="property"
                  className="w-full h-72 object-cover"
                />

                {/* CONTENT */}
                <div className="p-6">

                  {/* TITLE */}
                  <h2 className="text-3xl font-bold text-gray-800">
                    {
                      booking
                        .propertyId
                        ?.title
                    }
                  </h2>

                  {/* LOCATION */}
                  <p className="text-gray-500 text-lg mt-2">
                    📍{" "}
                    {booking
                      .propertyId
                      ?.location ||
                      "No location"}
                  </p>

                  {/* BLOCKCHAIN STATUS */}
                  <div className="mt-4 flex gap-3 flex-wrap">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      Blockchain:
                      {" "}
                      {booking.contractAddress
                        ? "ACTIVE"
                        : "PENDING"}
                    </span>

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm capitalize">
                      Lease:
                      {" "}
                      {booking.status}
                    </span>

                    {booking.disputeRaised && (
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                        Dispute Raised
                      </span>
                    )}

                  </div>

                  {/* BLOCKCHAIN DETAILS */}
                  {booking.contractAddress && (

                    <div className="mt-6 bg-gray-900 text-white rounded-xl p-5">

                      <h3 className="text-xl font-bold mb-4">
                        Smart Contract
                      </h3>

                      <div className="space-y-3 break-all">

                        <p>

                          <span className="font-semibold">
                            Contract Address:
                          </span>

                          <br />

                          <span className="text-green-400">
                            {
                              booking.contractAddress
                            }
                          </span>

                        </p>

                        <p>

                          <span className="font-semibold">
                            Deployment Tx:
                          </span>

                          <br />

                          <span className="text-blue-400">
                            {
                              booking.deploymentTxHash
                            }
                          </span>

                        </p>

                        <p>

                          <span className="font-semibold">
                            Escrow Status:
                          </span>{" "}

                          <span className="text-yellow-300">
                            ACTIVE
                          </span>

                        </p>

                        {/* ETHERSCAN */}
                        <a
                          href={`https://sepolia.etherscan.io/address/${booking.contractAddress}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block mt-3 bg-white text-black px-4 py-2 rounded-lg font-semibold"
                        >
                          View on Explorer
                        </a>

                      </div>

                    </div>
                  )}

                  {/* PRICING */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

                    <div className="bg-gray-100 p-4 rounded-xl">

                      <p className="text-sm text-gray-500">
                        Rent Paid
                      </p>

                      <h3 className="text-2xl font-bold mt-1">
                        ₹
                        {
                          booking.rentTotalINR
                        }
                      </h3>

                    </div>

                    <div className="bg-gray-100 p-4 rounded-xl">

                      <p className="text-sm text-gray-500">
                        Deposit Paid
                      </p>

                      <h3 className="text-2xl font-bold mt-1">
                        ₹
                        {
                          booking.depositINR
                        }
                      </h3>

                    </div>

                  </div>

                  {/* REFUND */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">

                    <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">

                      <p className="text-sm text-gray-500">
                        Damage Level
                      </p>

                      <h3 className="text-xl font-bold capitalize mt-1">
                        {
                          booking.damageLevel
                        }
                      </h3>

                    </div>

                    <div className="bg-green-50 p-4 rounded-xl border border-green-200">

                      <p className="text-sm text-gray-500">
                        Refund Amount
                      </p>

                      <h3 className="text-xl font-bold mt-1">
                        ₹
                        {
                          booking.refundAmount
                        }
                      </h3>

                    </div>

                  </div>

                  {/* DETAILS */}
                  <div className="mt-6 space-y-3 text-lg">

                    <p>
                      <span className="font-semibold">
                        Months Booked:
                      </span>{" "}
                      {
                        booking.monthsBooked
                      }
                    </p>

                    <p>
                      <span className="font-semibold">
                        Landlord:
                      </span>{" "}
                      {booking
                        .landlordId
                        ?.name ||
                        "N/A"}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Start Date:
                      </span>{" "}
                      {new Date(
                        booking.startDate
                      ).toLocaleDateString()}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Tenant Signed:
                      </span>{" "}

                      <span
                        className={`font-bold ${
                          booking.tenantSigned
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {booking.tenantSigned
                          ? "YES"
                          : "NO"}
                      </span>
                    </p>

                    <p>
                      <span className="font-semibold">
                        Landlord Signed:
                      </span>{" "}

                      <span
                        className={`font-bold ${
                          booking.landlordSigned
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {booking.landlordSigned
                          ? "YES"
                          : "NO"}
                      </span>
                    </p>

                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-wrap gap-4 mt-8">

                    {!booking.tenantSigned && (
                      <button
                        onClick={() =>
                          handleTenantSign(
                            booking
                          )
                        }
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
                      >
                        Sign Lease
                      </button>
                    )}

                    {booking.leasePdfUrl && (
                      <a
                        href={`http://localhost:4000${booking.leasePdfUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800"
                      >
                        Download Lease PDF
                      </a>
                    )}

                    {!booking.disputeRaised && (
                      <button
                        onClick={() =>
                          handleRaiseDispute(
                            booking._id
                          )
                        }
                        className="bg-red-500 text-white px-5 py-3 rounded-xl hover:bg-red-600"
                      >
                        Raise Dispute
                      </button>
                    )}

                  </div>

                </div>
              </div>
            )
          )}

        </div>
      )}
    </div>
  );
}