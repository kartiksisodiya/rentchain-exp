// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import PropertyCard from "../components/PropertyCard";
// import SubmitProperty from "../pages/SubmitProperty";

// export default function LandlordPage() {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("listings");
//   const [properties, setProperties] = useState([]);
//   const [requests, setRequests] = useState([]);
//   const [isTenantMode, setIsTenantMode] = useState(false);

//   // ✅ Toggle landlord ↔ tenant (fixed)
//   const handleToggle = () => {
//     setIsTenantMode((prev) => {
//       const newMode = !prev;
//       setTimeout(() => {
//         navigate(newMode ? "/tenant" : "/landlord");
//       }, 300);
//       return newMode;
//     });
//   };

//   // ✅ Fetch landlord properties
//   const fetchProperties = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/v1/properties/my", {
//         withCredentials: true,
//       });

//       // Normalize image URLs
//       setProperties(
//         res.data.properties.map((p) => ({
//           ...p,
//           images: p.images?.map((img) =>
//             img.startsWith("http") ? img : `http://localhost:4000/${img}`
//           ),
//         }))
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Error loading properties");
//     }
//   };

//   // ✅ Delete property
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this property?")) return;
//     try {
//       await axios.delete(`http://localhost:4000/api/v1/properties/${id}`, {
//         withCredentials: true,
//       });
//       setProperties((prev) => prev.filter((p) => p._id !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Error deleting property");
//     }
//   };

//   // ✅ Fetch tenant requests
//   const fetchRequests = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/v1/requests", {
//         withCredentials: true,
//       });
//       setRequests(res.data.requests || []);
//     } catch (err) {
//       console.error("Error fetching requests");
//     }
//   };

//   useEffect(() => {
//     fetchProperties();
//     fetchRequests();
//   }, []);

//   const fadeSlide = {
//     initial: { opacity: 0, y: 10 },
//     animate: { opacity: 1, y: 0 },
//     exit: { opacity: 0, y: -10 },
//     transition: { duration: 0.35 },
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-10">
//       {/* Header */}
//       <section className="flex justify-between items-center flex-wrap gap-4">
//         <div>
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
//             Manage Your Properties Effortlessly
//           </h1>
//           <p className="text-gray-500 mt-2">
//             Add, review, and handle tenant requests all in one place.
//           </p>
//         </div>

//         {/* Toggle */}
//         <div className="flex items-center gap-3">
//           <span className={`text-sm font-medium ${!isTenantMode ? "text-red-500" : "text-gray-500"}`}>
//             Landlord
//           </span>

//           <div
//             onClick={handleToggle}
//             className={`w-14 h-7 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition-all duration-300 ${
//               isTenantMode ? "bg-red-500" : "bg-gray-300"
//             }`}
//           >
//             <div
//               className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
//                 isTenantMode ? "translate-x-7" : "translate-x-0"
//               }`}
//             ></div>
//           </div>

//           <span className={`text-sm font-medium ${isTenantMode ? "text-red-500" : "text-gray-500"}`}>
//             Tenant
//           </span>
//         </div>
//       </section>

//       {/* Tabs */}
//       <div className="flex justify-center mb-6">
//         <div className="flex space-x-2 bg-white rounded-full shadow-md p-1">
//           {[
//             { id: "listings", label: "My Listings" },
//             { id: "add", label: "Add Property" },
//             { id: "requests", label: "Tenant Requests" },
//           ].map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`px-4 py-2 rounded-full transition-all ${
//                 activeTab === tab.id
//                   ? "bg-red-500 text-white shadow"
//                   : "text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Content */}
//       <div className="bg-white shadow-lg rounded-xl p-6">
//         <AnimatePresence mode="wait">

//           {/* My Listings */}
//           {activeTab === "listings" && (
//             <motion.section key="listings" {...fadeSlide} className="space-y-4">
//               <h3 className="text-2xl font-bold mb-4">My Listings</h3>

//               {properties.length ? (
//                 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {properties.map((property) => (
//                     <motion.div key={property._id} whileHover={{ scale: 1.02 }} className="relative">
//                       {/* ✅ Fixed prop name */}
//                       <PropertyCard p={property} />

//                       {/* Edit */}
//                       <button
//                         onClick={() => navigate(`/landlord/edit/${property._id}`)}
//                         className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
//                       >
//                         Edit
//                       </button>

//                       {/* Delete */}
//                       <button
//                         onClick={() => handleDelete(property._id)}
//                         className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
//                       >
//                         Delete
//                       </button>
//                     </motion.div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-gray-500 text-center">
//                   No properties yet. Add one to get started!
//                 </p>
//               )}
//             </motion.section>
//           )}

//           {/* Add Property */}
//           {activeTab === "add" && (
//             <motion.section key="add" {...fadeSlide} className="max-w-3xl mx-auto space-y-6">
//               <div className="text-center">
//                 <h3 className="text-2xl font-bold mb-2">Add a New Property</h3>
//                 <p className="text-gray-500">Fill out the details below to list your property.</p>
//               </div>
//               <SubmitProperty setProperties={setProperties} />
//             </motion.section>
//           )}

//           {/* Tenant Requests */}
//           {activeTab === "requests" && (
//             <motion.section key="requests" {...fadeSlide} className="space-y-4">
//               <h3 className="text-2xl font-bold mb-4">Tenant Requests</h3>

//               {requests.length ? (
//                 requests.map((req) => (
//                   <motion.div
//                     key={req._id}
//                     whileHover={{ scale: 1.01 }}
//                     className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex justify-between items-center shadow-sm"
//                   >
//                     <div>
//                       <p className="font-semibold">{req.tenant?.name}</p>
//                       <p className="text-gray-600 text-sm">{req.message}</p>
//                     </div>

//                     <div className="space-x-2">
//                       <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg">
//                         Accept
//                       </button>
//                       <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg">
//                         Reject
//                       </button>
//                     </div>
//                   </motion.div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-center">No tenant requests yet.</p>
//               )}
//             </motion.section>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState, useContext } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import PropertyCard from "../components/PropertyCard";
// import SubmitProperty from "./SubmitProperty";
// import { Context } from "../main";

// export default function LandlordPage() {
//   const navigate = useNavigate();
//   const { user, setUser } = useContext(Context);

//   const [activeTab, setActiveTab] = useState("listings");
//   const [properties, setProperties] = useState([]);
//   const [requests, setRequests] = useState([]);
//   const [isTenantMode, setIsTenantMode] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => setIsTenantMode(user?.role !== "landlord"), [user]);

//   const fetchProperties = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/v1/properties/my", { withCredentials: true });
//       setProperties((res.data.properties || []).map((p) => ({ ...p, images: p.images?.length ? p.images.map((img) => (img.startsWith("http") ? img : `http://localhost:4000/${img}`)) : ["/sample/placeholder.jpg"] })));
//     } catch (err) {
//       console.error(err);
//       setProperties([]);
//     }
//   };

//   const fetchRequests = async () => {
//     try {
//       const res = await axios.get("http://localhost:4000/api/v1/requests", { withCredentials: true });
//       setRequests(res.data.requests || []);
//     } catch (err) {
//       console.error("Requests fetch error", err);
//       setRequests([]);
//     }
//   };

//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       await Promise.all([fetchProperties(), fetchRequests()]);
//       setLoading(false);
//     })();
//     // eslint-disable-next-line
//   }, []);

//   const handleToggle = async () => {
//     const newRole = isTenantMode ? "landlord" : "tenant";
//     setIsTenantMode((s) => !s);
//     try {
//       const res = await axios.patch("http://localhost:4000/api/v1/user/role", { role: newRole }, { withCredentials: true });
//       if (res.data.user) setUser(res.data.user);
//       navigate(newRole === "tenant" ? "/tenant" : "/landlord");
//     } catch (err) {
//       console.error("Role change failed", err);
//       alert("Unable to change role");
//       setIsTenantMode((s) => !s);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete property?")) return;
//     try {
//       await axios.delete(`http://localhost:4000/api/v1/properties/${id}`, { withCredentials: true });
//       setProperties((prev) => prev.filter((p) => (p._id || p.id) !== id));
//     } catch (err) {
//       console.error("Delete failed", err);
//       alert("Unable to delete");
//     }
//   };

//   const handleAccept = async (reqId) => {
//     try {
//       const res = await axios.put(`http://localhost:4000/api/v1/requests/${reqId}/accept`, {}, { withCredentials: true });
//       setRequests((prev) => prev.map((r) => (r._id === reqId ? res.data.request : r)));
//       alert("Request accepted. Tenant can now pay.");
//     } catch (err) {
//       console.error(err);
//       alert("Accept failed");
//     }
//   };

//   const handleReject = async (reqId) => {
//     if (!window.confirm("Reject request?")) return;
//     try {
//       await axios.put(`http://localhost:4000/api/v1/requests/${reqId}/reject`, {}, { withCredentials: true });
//       setRequests((prev) => prev.filter((r) => r._id !== reqId));
//     } catch (err) {
//       console.error(err);
//       alert("Reject failed");
//     }
//   };

//   // tabs state fix
//   useEffect(() => {
//     setActiveTab("listings");
//   }, []);

//   const fadeSlide = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.35 } };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 space-y-10">
//       <section className="flex justify-between items-center flex-wrap gap-4">
//         <div>
//           <h1 className="text-3xl md:text-4xl font-bold">Manage Your Properties</h1>
//           <p className="text-gray-500 mt-2">Add, review, and handle tenant requests all in one place.</p>
//         </div>

//         <div className="flex items-center gap-3">
//           <span className={`text-sm font-medium ${!isTenantMode ? "text-red-500" : "text-gray-500"}`}>Landlord</span>
//           <div onClick={handleToggle} className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer ${isTenantMode ? "bg-red-500" : "bg-gray-300"}`}>
//             <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${isTenantMode ? "translate-x-7" : "translate-x-0"}`} />
//           </div>
//           <span className={`text-sm font-medium ${isTenantMode ? "text-red-500" : "text-gray-500"}`}>Tenant</span>
//         </div>
//       </section>

//       <div className="flex justify-center mb-6">
//         <div className="flex space-x-2 bg-white rounded-full shadow-md p-1">
//           {[
//             { id: "listings", label: "My Listings" },
//             { id: "add", label: "Add Property" },
//             { id: "requests", label: "Tenant Requests" },
//             { id: "payments", label: "Payments" },
//           ].map((tab) => (
//             <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 rounded-full ${activeTab === tab.id ? "bg-red-500 text-white shadow" : "text-gray-700 hover:bg-gray-200"}`}>{tab.label}</button>
//           ))}
//         </div>
//       </div>

//       <div className="bg-white shadow-lg rounded-xl p-6">
//         <AnimatePresence mode="wait">
//           {activeTab === "listings" && (
//             <motion.section key="listings" {...fadeSlide} className="space-y-4">
//               <h3 className="text-2xl font-bold mb-4">My Listings</h3>
//               {loading ? <div>Loading...</div> : properties.length ? (
//                 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {properties.map((property) => (
//                     <motion.div key={property._id || property.id} whileHover={{ scale: 1.02 }} className="relative">
//                       <PropertyCard p={property} currentUser={user} />
//                       <div className="absolute top-2 left-2">
//                         <button onClick={() => navigate(`/edit-property/${property._id || property.id}`)} className="bg-blue-500 text-white px-2 py-1 rounded text-sm">Edit</button>
//                       </div>
//                       <div className="absolute top-2 right-2">
//                         <button onClick={() => handleDelete(property._id || property.id)} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Delete</button>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               ) : <p className="text-gray-500 text-center">No properties yet.</p>}
//             </motion.section>
//           )}

//           {activeTab === "add" && (
//             <motion.section key="add" {...fadeSlide} className="max-w-3xl mx-auto space-y-6">
//               <SubmitProperty setProperties={setProperties} />
//             </motion.section>
//           )}

//           {activeTab === "requests" && (
//             <motion.section key="requests" {...fadeSlide} className="space-y-4">
//               <h3 className="text-2xl font-bold mb-4">Tenant Requests</h3>
//               {requests.length ? requests.map((req) => (
//                 <div key={req._id} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
//                   <div>
//                     <p className="font-semibold">{req.tenant?.name || "Unknown"}</p>
//                     <p className="text-gray-600 text-sm">{req.message}</p>
//                     <p className="text-xs text-gray-400 mt-1">For: {req.property?.title || "Property"}</p>
//                   </div>
//                   <div className="space-x-2">
//                     <button onClick={() => handleAccept(req._id)} className="bg-green-500 text-white px-4 py-1 rounded-lg">Accept</button>
//                     <button onClick={() => handleReject(req._id)} className="bg-red-500 text-white px-4 py-1 rounded-lg">Reject</button>
//                   </div>
//                 </div>
//               )) : <p className="text-center text-gray-500">No tenant requests yet.</p>}
//             </motion.section>
//           )}

//           {activeTab === "payments" && (
//             <motion.section key="payments" {...fadeSlide}>
//               <h3 className="text-2xl font-bold mb-4">Payment History</h3>
//               <LandlordPayments ownerId={user?._id} />
//             </motion.section>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// // simple payments component (reads from /payments)
// function LandlordPayments({ ownerId }) {
//   const [payments, setPayments] = useState([]);
//   useEffect(() => {
//     const fetchPayments = async () => {
//       try {
//         const res = await axios.get(`/api/v1/payments?ownerId=${ownerId}`, { withCredentials: true });
//         setPayments(res.data.payments || []);
//       } catch (err) {
//         console.error("Payments fetch failed", err);
//         setPayments([]);
//       }
//     };
//     if (ownerId) fetchPayments();
//   }, [ownerId]);

//   if (!payments.length) return <p className="text-gray-500">No payments yet.</p>;
//   return (
//     <div className="space-y-4">
//       {payments.map((p) => (
//         <div key={p._id} className="p-3 border rounded-lg bg-gray-50 flex justify-between items-center">
//           <div>
//             <div className="font-semibold">Booking ID: {p.bookingId || p._id}</div>
//             <div className="text-sm text-gray-600">Tenant: {p.tenantName || p.tenantEmail}</div>
//             <div className="text-sm text-gray-600">Property: {p.propertyTitle}</div>
//           </div>
//           <div className="text-right">
//             <div className="font-semibold">₹{p.amount}</div>
//             <div className="text-xs text-gray-500">{new Date(p.paidAt).toLocaleString()}</div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
// src/pages/LandlordPage.jsx
// src/pages/LandlordPage.jsx
import React, {
  useEffect,
  useState,
  useContext,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import Web3 from "web3";

import PropertyCard from "../components/PropertyCard";
import SubmitProperty from "../pages/SubmitProperty";

import {
  RENTAL_ESCROW_ABI,
} from "../contracts/RentalEscrowABI";

import { Context } from "../main";

export default function LandlordPage() {

  const navigate = useNavigate();

  const { user, setUser } =
    useContext(Context);

  const [activeTab, setActiveTab] =
    useState("listings");

  const [properties, setProperties] =
    useState([]);

  const [requests, setRequests] =
    useState([]);

  const [bookings, setBookings] =
    useState([]);

  const [isTenantMode, setIsTenantMode] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    setIsTenantMode(
      user?.role !== "landlord"
    );

  }, [user]);

  /* =========================================
     FETCH PROPERTIES
  ========================================= */
  const fetchProperties = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/v1/properties/my",
        {
          withCredentials: true,
        }
      );

      const mapped =
        (res.data.properties || []).map(
          (p) => ({
            ...p,

            images: p.images?.length
              ? p.images.map((img) =>
                  img.startsWith("http")
                    ? img
                    : `http://localhost:4000/${img}`
                )
              : ["/sample/placeholder.jpg"],
          })
        );

      setProperties(mapped);

    } catch (err) {

      console.error(err);

      setProperties([]);
    }
  };

  /* =========================================
     FETCH REQUESTS
  ========================================= */
  const fetchRequests = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/v1/requests",
        {
          withCredentials: true,
        }
      );

      setRequests(
        res.data.requests || []
      );

    } catch (err) {

      console.error(err);

      setRequests([]);
    }
  };

  /* =========================================
     FETCH BOOKINGS
  ========================================= */
  const fetchBookings = async () => {

    try {

      const res = await axios.get(
        "http://localhost:4000/api/v1/bookings/landlord",
        {
          withCredentials: true,
        }
      );

      setBookings(
        res.data.bookings || []
      );

    } catch (err) {

      console.error(err);

      setBookings([]);
    }
  };

  useEffect(() => {

    (async () => {

      setLoading(true);

      await Promise.all([
        fetchProperties(),
        fetchRequests(),
        fetchBookings(),
      ]);

      setLoading(false);

    })();

  }, []);

  /* =========================================
     TOGGLE ROLE
  ========================================= */
  const handleToggle = async () => {

    const newRole =
      isTenantMode
        ? "landlord"
        : "tenant";

    setIsTenantMode((s) => !s);

    try {

      const res = await axios.patch(
        "http://localhost:4000/api/v1/user/role",
        {
          role: newRole,
        },
        {
          withCredentials: true,
        }
      );

      if (
        res.data.user &&
        setUser
      ) {

        setUser(res.data.user);
      }

      navigate(
        newRole === "tenant"
          ? "/tenant"
          : "/landlord"
      );

    } catch (err) {

      console.error(err);

      alert(
        "Unable to change role"
      );

      setIsTenantMode((s) => !s);
    }
  };

  /* =========================================
     DELETE PROPERTY
  ========================================= */
  const handleDelete = async (
    id
  ) => {

    if (
      !window.confirm(
        "Delete property?"
      )
    )
      return;

    try {

      await axios.delete(
        `http://localhost:4000/api/v1/properties/${id}`,
        {
          withCredentials: true,
        }
      );

      setProperties((prev) =>
        prev.filter(
          (p) =>
            (p._id || p.id) !== id
        )
      );

    } catch (err) {

      console.error(err);

      alert(
        "Unable to delete property"
      );
    }
  };

  /* =========================================
     BLOCKCHAIN LANDLORD SIGN
  ========================================= */
  const handleBlockchainSign =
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

        const accounts =
          await window.ethereum.request(
            {
              method:
                "eth_requestAccounts",
            }
          );

        const wallet =
          accounts[0];

        const web3 =
          new Web3(
            window.ethereum
          );

        const contract =
          new web3.eth.Contract(
            RENTAL_ESCROW_ABI,
            booking.contractAddress
          );

        const tx =
          await contract.methods
            .approve()
            .send({
              from: wallet,
            });

        await axios.put(
          `http://localhost:4000/api/v1/bookings/${booking._id}/landlord-sign`,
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

  const fadeSlide = {
    initial: {
      opacity: 0,
      y: 10,
    },

    animate: {
      opacity: 1,
      y: 0,
    },

    exit: {
      opacity: 0,
      y: -10,
    },

    transition: {
      duration: 0.35,
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-10">

      {/* HEADER */}
      <section className="flex justify-between items-center flex-wrap gap-4">

        <div>

          <h1 className="text-3xl md:text-4xl font-bold">
            Manage Your Properties
          </h1>

          <p className="text-gray-500 mt-2">
            Add, review, and handle tenant requests.
          </p>

        </div>

        <div className="flex items-center gap-3">

          <span
            className={`text-sm font-medium ${
              !isTenantMode
                ? "text-red-500"
                : "text-gray-500"
            }`}
          >
            Landlord
          </span>

          <div
            onClick={handleToggle}
            className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer ${
              isTenantMode
                ? "bg-red-500"
                : "bg-gray-300"
            }`}
          >

            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                isTenantMode
                  ? "translate-x-7"
                  : "translate-x-0"
              }`}
            />

          </div>

          <span
            className={`text-sm font-medium ${
              isTenantMode
                ? "text-red-500"
                : "text-gray-500"
            }`}
          >
            Tenant
          </span>

        </div>
      </section>

      {/* TABS */}
      <div className="flex justify-center mb-6">

        <div className="flex space-x-2 bg-white rounded-full shadow-md p-1">

          {[
            {
              id: "listings",
              label: "My Listings",
            },

            {
              id: "add",
              label: "Add Property",
            },

            {
              id: "requests",
              label: "Tenant Requests",
            },

            {
              id: "bookings",
              label:
                "Lease Management",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(tab.id)
              }
              className={`px-4 py-2 rounded-full ${
                activeTab === tab.id
                  ? "bg-red-500 text-white shadow"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}

        </div>
      </div>

      {/* CONTENT */}
      <div className="bg-white shadow-lg rounded-xl p-6">

        <AnimatePresence mode="wait">

          {/* LISTINGS */}
          {activeTab === "listings" && (
            <motion.section
              key="listings"
              {...fadeSlide}
              className="space-y-4"
            >

              <h3 className="text-2xl font-bold mb-4">
                My Listings
              </h3>

              {loading ? (

                <div>Loading...</div>

              ) : properties.length ? (

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                  {properties.map(
                    (property) => (

                      <motion.div
                        key={
                          property._id ||
                          property.id
                        }
                        whileHover={{
                          scale: 1.02,
                        }}
                        className="relative"
                      >

                        <PropertyCard
                          p={property}
                          currentUser={user}
                        />

                        <div className="absolute top-2 right-2">

                          <button
                            onClick={() =>
                              handleDelete(
                                property._id ||
                                  property.id
                              )
                            }
                            className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                          >
                            Delete
                          </button>

                        </div>

                      </motion.div>
                    )
                  )}

                </div>

              ) : (

                <p className="text-gray-500 text-center">
                  No properties yet.
                </p>

              )}

            </motion.section>
          )}

          {/* ADD PROPERTY */}
          {activeTab === "add" && (
            <motion.section
              key="add"
              {...fadeSlide}
              className="max-w-3xl mx-auto"
            >

              <SubmitProperty
                setProperties={(
                  newList
                ) =>
                  setProperties(
                    (prev) => [
                      newList[0],
                      ...prev,
                    ]
                  )
                }
              />

            </motion.section>
          )}

          {/* BOOKINGS */}
          {activeTab === "bookings" && (
            <motion.section
              key="bookings"
              {...fadeSlide}
              className="space-y-6"
            >

              <h3 className="text-3xl font-bold">
                Lease & Booking Management
              </h3>

              {bookings.length === 0 ? (

                <p>No bookings yet.</p>

              ) : (

                <div className="grid gap-8">

                  {bookings.map(
                    (booking) => (

                      <div
                        key={booking._id}
                        className="bg-gray-50 rounded-2xl shadow overflow-hidden border"
                      >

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
                          alt=""
                          className="w-full h-72 object-cover"
                        />

                        <div className="p-6">

                          <h2 className="text-3xl font-bold">
                            {
                              booking
                                .propertyId
                                ?.title
                            }
                          </h2>

                          <p className="mt-2 text-gray-500">
                            📍{" "}
                            {
                              booking
                                .propertyId
                                ?.location
                            }
                          </p>

                          {/* BLOCKCHAIN DETAILS */}
                          {booking.contractAddress && (

                            <div className="mt-6 bg-gray-900 text-white rounded-xl p-5">

                              <h3 className="text-xl font-bold mb-4">
                                Blockchain Lease
                              </h3>

                              <div className="space-y-3 break-all">

                                <p>
                                  Contract:
                                  <br />
                                  <span className="text-green-400">
                                    {
                                      booking.contractAddress
                                    }
                                  </span>
                                </p>

                                <p>
                                  Deployment Tx:
                                  <br />
                                  <span className="text-blue-400">
                                    {
                                      booking.deploymentTxHash
                                    }
                                  </span>
                                </p>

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

                          <div className="mt-6 space-y-3">

                            <p>
                              Tenant:
                              {" "}
                              {
                                booking
                                  .tenantId
                                  ?.name
                              }
                            </p>

                            <p>
                              Status:
                              {" "}

                              <span className="capitalize text-green-600 font-bold">
                                {
                                  booking.status
                                }
                              </span>
                            </p>

                            <p>
                              Rent:
                              {" "}
                              ₹
                              {
                                booking.rentTotalINR
                              }
                            </p>

                            <p>
                              Deposit:
                              {" "}
                              ₹
                              {
                                booking.depositINR
                              }
                            </p>

                            <p>
                              Refund:
                              {" "}
                              ₹
                              {
                                booking.refundAmount
                              }
                            </p>

                            <p>
                              Tenant Signed:
                              {" "}

                              <span className={`font-bold ${
                                booking.tenantSigned
                                  ? "text-green-600"
                                  : "text-red-500"
                              }`}>
                                {booking.tenantSigned
                                  ? "YES"
                                  : "NO"}
                              </span>
                            </p>

                            <p>
                              Landlord Signed:
                              {" "}

                              <span className={`font-bold ${
                                booking.landlordSigned
                                  ? "text-green-600"
                                  : "text-red-500"
                              }`}>
                                {booking.landlordSigned
                                  ? "YES"
                                  : "NO"}
                              </span>
                            </p>

                          </div>

                          {/* ACTIONS */}
                          <div className="flex flex-wrap gap-4 mt-8">

                            {!booking.landlordSigned && (
                              <button
                                onClick={() =>
                                  handleBlockchainSign(
                                    booking
                                  )
                                }
                                className="bg-blue-600 text-white px-5 py-3 rounded-xl"
                              >
                                Sign Lease On-Chain
                              </button>
                            )}

                            <button
                              onClick={async () => {

                                const damageLevel =
                                  prompt(
                                    "Damage level: none / minor / moderate / severe"
                                  );

                                if (
                                  !damageLevel
                                )
                                  return;

                                const damageDescription =
                                  prompt(
                                    "Damage description"
                                  );

                                const estimatedRepairCost =
                                  prompt(
                                    "Estimated repair cost"
                                  );

                                try {

                                  const res =
                                    await axios.put(
                                      `http://localhost:4000/api/v1/bookings/${booking._id}/report-damage`,
                                      {
                                        damageLevel,
                                        damageDescription,
                                        estimatedRepairCost,
                                      },
                                      {
                                        withCredentials: true,
                                      }
                                    );

                                  alert(
                                    `Refund Amount: ₹${res.data.refundAmount}`
                                  );

                                  fetchBookings();

                                } catch (error) {

                                  console.error(
                                    error
                                  );

                                  alert(
                                    "Failed to report damage"
                                  );
                                }
                              }}
                              className="bg-yellow-500 text-white px-5 py-3 rounded-xl"
                            >
                              Report Damage
                            </button>

                            <button
                              onClick={async () => {

                                try {

                                  const res =
                                    await axios.put(
                                      `http://localhost:4000/api/v1/bookings/${booking._id}/complete`,
                                      {},
                                      {
                                        withCredentials: true,
                                      }
                                    );

                                  alert(
                                    res.data.message
                                  );

                                  fetchBookings();

                                } catch (error) {

                                  console.error(
                                    error
                                  );

                                  alert(
                                    "Failed to complete lease"
                                  );
                                }
                              }}
                              className="bg-green-600 text-white px-5 py-3 rounded-xl"
                            >
                              Complete Lease
                            </button>

                            <button
                              onClick={async () => {

                                try {

                                  const res =
                                    await axios.put(
                                      `http://localhost:4000/api/v1/bookings/${booking._id}/release-refund`,
                                      {},
                                      {
                                        withCredentials: true,
                                      }
                                    );

                                  alert(
                                    `Refund Released: ₹${res.data.refundAmount}`
                                  );

                                  fetchBookings();

                                } catch (error) {

                                  console.error(
                                    error
                                  );

                                  alert(
                                    "Failed to release refund"
                                  );
                                }
                              }}
                              className="bg-purple-600 text-white px-5 py-3 rounded-xl"
                            >
                              Release Refund
                            </button>

                            {booking.leasePdfUrl && (
                              <a
                                href={`http://localhost:4000${booking.leasePdfUrl}`}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-black text-white px-5 py-3 rounded-xl"
                              >
                                Download Agreement
                              </a>
                            )}

                          </div>

                        </div>
                      </div>
                    )
                  )}

                </div>
              )}

            </motion.section>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}