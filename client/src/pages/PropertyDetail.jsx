// // import React, { useState } from 'react'
// // import { useParams } from 'react-router-dom'
// // import sampleData from "../data/sampleProperties";

// // export default function PropertyDetail() {
// //   const { id } = useParams()
// //   const p = sampleData.find(x => String(x.id) === String(id)) || sampleData[0]
// //   const [selectedTime, setSelectedTime] = useState('')

// //   return (
// //     <div className="section-card max-w-6xl mx-auto">
// //       <div className="grid md:grid-cols-3 gap-6">
// //         {/* Left: Images + Info */}
// //         <div className="md:col-span-2">
// //           {/* Image Gallery */}
// //           <div className="grid grid-cols-2 gap-3 mb-4">
// //             {p.images?.map((img, i) => (
// //               <img key={i} src={img} alt={`img-${i}`} className="w-full h-48 object-cover rounded" />
// //             ))}
// //           </div>

// //           {/* Basic Info */}
// //           <h1 className="text-3xl font-bold">{p.title}</h1>
// //           <p className="text-gray-500">{p.address}, {p.location}</p>

// //           {/* Description */}
// //           <div className="mt-4">
// //             <h2 className="font-semibold text-lg mb-2">Description</h2>
// //             <p className="text-gray-700">{p.description}</p>
// //           </div>

// //           {/* Property Details */}
// //           <div className="mt-6 grid grid-cols-2 gap-4">
// //             <div><strong>Type:</strong> {p.type}</div>
// //             <div><strong>Area:</strong> {p.area} sqft</div>
// //             <div><strong>Bedrooms:</strong> {p.bedrooms}</div>
// //             <div><strong>Bathrooms:</strong> {p.bathrooms}</div>
// //             <div><strong>Status:</strong> {p.status || "Available"}</div>
// //             <div><strong>Posted On:</strong> {p.postedDate || "N/A"}</div>
// //           </div>

// //           {/* Amenities */}
// //           {p.amenities && (
// //             <div className="mt-6">
// //               <h2 className="font-semibold text-lg mb-2">Amenities</h2>
// //               <ul className="list-disc pl-6 text-gray-700">
// //                 {p.amenities.map((a, i) => <li key={i}>{a}</li>)}
// //               </ul>
// //             </div>
// //           )}
// //         </div>

// //         {/* Right: Pricing + Owner Info */}
// //         <aside className="bg-gray-50 rounded p-6 shadow-sm">
// //           <div className="text-3xl font-bold text-red-500">₹ {p.price}</div>
// //           <div className="mt-4 text-sm">{p.bedrooms} bd • {p.bathrooms} ba • {p.area} sqft</div>

// //           {/* Owner Info */}
// //           <div className="mt-6">
// //             <h3 className="font-semibold text-lg">Owner Details</h3>
// //             <p className="mt-2"><strong>Name:</strong> {p.owner?.name || "N/A"}</p>
// //             <p><strong>Email:</strong> {p.owner?.email || "N/A"}</p>
// //             <p><strong>Phone:</strong> {p.owner?.phone || "N/A"}</p>
// //           </div>

// //           {/* Action Buttons */}
// //           <div className="mt-6 space-y-3">
// //             <button className="w-full py-3 bg-red-500 text-white rounded hover:bg-red-600 transition">
// //               Book Appointment
// //             </button>

// //             <div className="flex gap-2">
// //               <input
// //                 type="time"
// //                 value={selectedTime}
// //                 onChange={(e) => setSelectedTime(e.target.value)}
// //                 className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
// //               />
// //               <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
// //                 Schedule
// //               </button>
// //             </div>

// //             <button className="w-full py-3 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition">
// //               💬 Chat with Owner
// //             </button>

// //             <button className="w-full py-3 bg-black text-white rounded hover:bg-gray-800 transition">
// //               Contact Owner
// //             </button>
// //           </div>
// //         </aside>
// //       </div>
// //     </div>
// //   )
// // }
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// export default function PropertyDetail({ properties, user }) {
//   const { id } = useParams();
//   const [selectedDate, setSelectedDate] = useState("");
//   const [selectedTime, setSelectedTime] = useState("");
//   const [bookingMsg, setBookingMsg] = useState("");
//   const [loading, setLoading] = useState(false);

//   const property = properties?.find(
//     (p) => String(p._id || p.id) === String(id)
//   );

//   if (!property)
//     return <div className="text-center mt-10 text-lg">Property not found ❌</div>;

//   // ✅ Handle booking
//   const handleBookAppointment = async () => {
//     if (!selectedDate || !selectedTime) {
//       setBookingMsg("⚠️ Please select both date and time");
//       return;
//     }

//     try {
//       setLoading(true);

//       const formattedDateTime = `${selectedDate}T${selectedTime}:00`;

//       const res = await axios.post(
//         "http://localhost:4000/api/appointments/book",
//         {
//           propertyId: property._id || property.id,
//           userId: user?._id || "670a0e4e9f123abc12345678", // temporary fallback
//           time: formattedDateTime, // send full ISO time string
//         },
//         { withCredentials: true }
//       );

//       setBookingMsg(res.data.message || "✅ Appointment booked successfully!");
//       setSelectedDate("");
//       setSelectedTime("");
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         "❌ Booking failed. Try again later.";
//       setBookingMsg(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="section-card max-w-6xl mx-auto px-4 py-8">
//       <div className="grid md:grid-cols-3 gap-8">
//         {/* Left Side */}
//         <div className="md:col-span-2">
//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
//             {property.images?.map((img, i) => (
//               <img
//                 key={i}
//                 src={img}
//                 alt={`img-${i}`}
//                 className="w-full h-48 object-cover rounded-xl shadow-sm"
//               />
//             ))}
//           </div>

//           <h1 className="text-3xl font-bold mb-1">{property.title}</h1>
//           <p className="text-gray-500 mb-4">
//             📍 {property.address}, {property.location}
//           </p>

//           <h2 className="font-semibold text-lg mb-2">Description</h2>
//           <p className="text-gray-700 mb-6">{property.description}</p>

//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 mb-6">
//             <div><strong>Type:</strong> {property.type}</div>
//             <div><strong>Area:</strong> {property.area} sqft</div>
//             <div><strong>Bedrooms:</strong> {property.bedrooms}</div>
//             <div><strong>Bathrooms:</strong> {property.bathrooms}</div>
//             <div><strong>Status:</strong> {property.status || "Available"}</div>
//             <div><strong>Posted On:</strong> {property.postedDate || "N/A"}</div>
//           </div>
//         </div>

//         {/* Right Side */}
//         <aside className="bg-gray-50 p-6 rounded-2xl shadow-sm border border-gray-200">
//           <div className="text-3xl font-bold text-red-500">
//             ₹ {property.price}
//           </div>
//           <div className="mt-2 text-sm text-gray-600">
//             {property.bedrooms} bd • {property.bathrooms} ba • {property.area} sqft
//           </div>

//           <div className="mt-6 border-t pt-4">
//             <h3 className="font-semibold text-lg mb-2">Owner Details</h3>
//             <p><strong>Name:</strong> {property.owner?.name || "N/A"}</p>
//             <p><strong>Email:</strong> {property.owner?.email || "N/A"}</p>
//             <p><strong>Phone:</strong> {property.owner?.phone || "N/A"}</p>
//           </div>

//           {/* 🗓 Appointment Booking */}
//           <div className="mt-8 space-y-3">
//             <h3 className="font-semibold text-md mb-2">Book Appointment</h3>

//             {/* Date + Time Inputs */}
//             <div className="flex flex-col sm:flex-row gap-2">
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => setSelectedDate(e.target.value)}
//                 className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
//               />
//               <input
//                 type="time"
//                 value={selectedTime}
//                 onChange={(e) => setSelectedTime(e.target.value)}
//                 className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
//               />
//             </div>

//             {/* Book Button */}
//             <button
//               onClick={handleBookAppointment}
//               disabled={loading}
//               className={`w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition ${
//                 loading ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               {loading ? "Booking..." : "Book Appointment"}
//             </button>

//             {/* Feedback Message */}
//             {bookingMsg && (
//               <p
//                 className={`text-center text-sm mt-2 ${
//                   bookingMsg.startsWith("✅")
//                     ? "text-green-600"
//                     : bookingMsg.startsWith("❌")
//                     ? "text-red-600"
//                     : "text-gray-700"
//                 }`}
//               >
//                 {bookingMsg}
//               </p>
//             )}
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }
// import React, { useState, useEffect, useContext } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import sampleData from "../data/sampleProperties.js";
// import { Context } from "../main";

// // 1️⃣ Load Razorpay script
// const loadRazorpay = () => {
//   return new Promise((resolve) => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.onload = () => resolve(true);
//     script.onerror = () => resolve(false);
//     document.body.appendChild(script);
//   });
// };

// export default function PropertyDetail() {
//   const { id } = useParams();
//   const { user } = useContext(Context);

//   const [property, setProperty] = useState(null);
//   const [selectedDate, setSelectedDate] = useState("");
//   const [selectedTime, setSelectedTime] = useState("");
//   const [bookingMsg, setBookingMsg] = useState("");
//   const [loading, setLoading] = useState(false);

//   // 🟢 Load property: backend if ObjectId, otherwise sample
//   useEffect(() => {
//     const loadProperty = async () => {
//       const sample = sampleData.find((p) => String(p.id) === String(id));
//       if (sample) {
//         setProperty(sample);
//         return;
//       }

//       try {
//         const res = await axios.get(
//           `http://localhost:4000/api/v1/properties/${id}`
//         );
//         const p = res.data.property;

//         p.images = p.images?.map((img) => `http://localhost:4000/${img}`);
//         p.isSample = false;

//         setProperty(p);
//       } catch (err) {
//         console.log(err);
//         setProperty(null);
//       }
//     };

//     loadProperty();
//   }, [id]);

//   if (!property)
//     return (
//       <div className="text-center mt-10 text-lg">Property not found ❌</div>
//     );

//   // 🔵 Appointment Booking — only backend
//   const handleBookAppointment = async () => {
//     if (property.isSample) return alert("Sample property — booking disabled.");

//     if (!selectedDate || !selectedTime) {
//       setBookingMsg("⚠️ Please select date & time");
//       return;
//     }

//     setLoading(true);
//     try {
//       const schedule = `${selectedDate}T${selectedTime}:00`;

//       await axios.post(
//         "http://localhost:4000/api/v1/requests",
//         { propertyId: property._id, schedule },
//         { withCredentials: true }
//       );

//       setBookingMsg("✅ Appointment booked");
//     } catch (err) {
//       setBookingMsg("❌ Booking failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🟣 Fake Rent Payment (NO backend)
//   const handleFakeRentPayment = async () => {
//     const loaded = await loadRazorpay();
//     if (!loaded) {
//       return alert("Failed to load Razorpay SDK");
//     }

//     const fakeOrderId = "order_FAKE_123456";

//     const options = {
//       key: "rzp_test_123456789", // fake test key
//       amount: "1000", // ₹10 in paise
//       currency: "INR",
//       name: "RentChain Demo Rent Payment",
//       description: `Fake Rent Payment for ${property.title}`,
//       order_id: fakeOrderId,

//       prefill: {
//         name: user?.name || "Demo User",
//         email: user?.email || "demo@example.com",
//         contact: "9999999999",
//       },

//       theme: { color: "#10b981" },

//       handler: function (response) {
//         alert(`
// 🎉 Fake Rent Payment Successful!

// Payment ID: ${response.razorpay_payment_id}
// Order ID: ${response.razorpay_order_id}

// (No real transaction was done — this is a demo)
//         `);
//       },

//       modal: {
//         ondismiss: function () {
//           alert("Payment cancelled (demo)");
//         },
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   // 🟠 Security Deposit — real payment (backend)
//   const handlePayment = async () => {
//     if (property.isSample)
//       return alert("Sample property — payment disabled.");

//     const loaded = await loadRazorpay();
//     if (!loaded) return alert("Failed to load Razorpay SDK");

//     try {
//       const orderRes = await axios.post(
//         "http://localhost:4000/api/v1/payments/create-order",
//         { propertyId: property._id },
//         { withCredentials: true }
//       );

//       const { amount, orderId, currency, userDetails } = orderRes.data;

//       const options = {
//         key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//         amount,
//         currency,
//         name: "RentChain Security Deposit",
//         description: "Secure your booking",
//         order_id: orderId,

//         prefill: {
//           name: userDetails?.name,
//           email: userDetails?.email,
//           contact: userDetails?.phone || "9999999999",
//         },

//         theme: { color: "#6366f1" },

//         handler: async function (response) {
//           try {
//             await axios.post(
//               "http://localhost:4000/api/v1/payments/verify",
//               {
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_order_id: response.razorpay_order_id,
//                 razorpay_signature: response.razorpay_signature,
//                 propertyId: property._id,
//               },
//               { withCredentials: true }
//             );

//             alert("🎉 Payment Successful!");
//           } catch (err) {
//             alert("Verification failed.");
//           }
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (err) {
//       alert("Payment failed.");
//     }
//   };

//   return (
//     <div className="section-card max-w-6xl mx-auto px-4 py-8">
//       <div className="grid md:grid-cols-3 gap-8">
//         {/* LEFT — IMAGES */}
//         <div className="md:col-span-2">
//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
//             {property.images?.map((img, i) => (
//               <img
//                 key={i}
//                 src={img}
//                 alt={`img-${i}`}
//                 className="w-full h-48 object-cover rounded-xl shadow-sm"
//               />
//             ))}
//           </div>

//           <h1 className="text-3xl font-bold mb-1">{property.title}</h1>
//           <p className="text-gray-500 mb-4">
//             📍 {property.address}, {property.location}
//           </p>

//           <h2 className="text-lg font-semibold mb-2">Description</h2>
//           <p className="text-gray-700 mb-6">{property.description}</p>

//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 mb-6">
//             <div>
//               <strong>Type:</strong> {property.propertyType}
//             </div>
//             <div>
//               <strong>Area:</strong> {property.area || "N/A"} sqft
//             </div>
//             <div>
//               <strong>Bedrooms:</strong> {property.bedrooms}
//             </div>
//             <div>
//               <strong>Bathrooms:</strong> {property.bathrooms}
//             </div>
//             <div>
//               <strong>Status:</strong> {property.status || "Available"}
//             </div>
//             <div>
//               <strong>Posted:</strong>{" "}
//               {property.createdAt
//                 ? new Date(property.createdAt).toLocaleDateString()
//                 : "Sample"}
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDEBAR */}
//         <aside className="bg-gray-50 p-6 rounded-2xl shadow-sm border">
//           <div className="text-3xl font-bold text-red-500">
//             ₹ {property.price}
//           </div>
//           <div className="mt-2 text-sm text-gray-600">
//             {property.bedrooms} bd • {property.bathrooms} ba
//           </div>

//           {/* Owner */}
//           {!property.isSample && (
//             <>
//               <div className="mt-6 border-t pt-4">
//                 <h3 className="font-semibold text-lg mb-2">Owner Details</h3>
//                 <p>
//                   <strong>Name:</strong> {property.owner?.name}
//                 </p>
//                 <p>
//                   <strong>Email:</strong> {property.owner?.email}
//                 </p>
//                 <p>
//                   <strong>Phone:</strong> {property.owner?.phone}
//                 </p>
//               </div>

//               {/* Booking */}
//               <div className="mt-8 space-y-3">
//                 <h3 className="font-semibold text-md mb-2">
//                   Book Appointment
//                 </h3>
//                 <div className="flex flex-col sm:flex-row gap-2">
//                   <input
//                     type="date"
//                     value={selectedDate}
//                     onChange={(e) => setSelectedDate(e.target.value)}
//                     className="border p-2 rounded"
//                   />
//                   <input
//                     type="time"
//                     value={selectedTime}
//                     onChange={(e) => setSelectedTime(e.target.value)}
//                     className="border p-2 rounded"
//                   />
//                 </div>

//                 <button
//                   onClick={handleBookAppointment}
//                   className="w-full bg-blue-600 text-white py-2 rounded"
//                 >
//                   Book Appointment
//                 </button>

//                 <button
//                   onClick={handlePayment}
//                   className="w-full bg-purple-600 text-white py-2 rounded"
//                 >
//                   Pay Security Deposit
//                 </button>

//                 {/* 🟢 DEMO RENT PAYMENT */}
//                 <button
//                   onClick={handleFakeRentPayment}
//                   className="w-full bg-green-600 text-white py-2 rounded"
//                 >
//                   Pay Rent (Demo)
//                 </button>

//                 {bookingMsg && (
//                   <p className="text-sm text-center mt-2">{bookingMsg}</p>
//                 )}
//               </div>
//             </>
//           )}

//           {/* SAMPLE NOTICE */}
//           {property.isSample && (
//             <div className="mt-6 text-sm text-center text-gray-500">
//               This is sample data. Booking & real payments disabled.
//               <br />
//               <br />
//               <button
//                 onClick={handleFakeRentPayment}
//                 className="w-full bg-green-600 text-white py-2 rounded"
//               >
//                 Fake Rent Payment (Demo)
//               </button>
//             </div>
//           )}
//         </aside>
//       </div>
//     </div>
//   );
// }
// src/pages/PropertyDetail.jsx

// src/pages/PropertyDetail.jsx
import React, {
  useState,
} from "react";

import { useParams } from "react-router-dom";

import PaymentFlow from "../components/PaymentFlow";

import sampleData from "../data/sampleProperties";

export default function PropertyDetail({
  properties = [],
}) {

  const { id } =
    useParams();

  const [months, setMonths] =
    useState(1);

  console.log(
    "URL Param ID =",
    id
  );

  /* =========================================
     FIND PROPERTY
  ========================================= */

  // Backend property
  let property =
    properties.find(
      (p) =>
        String(p._id) ===
        String(id)
    ) ||

    properties.find(
      (p) =>
        String(p.id) ===
        String(id)
    );

  // Sample fallback
  if (!property) {

    property =
      sampleData.find(
        (p) =>
          String(p.id) ===
          String(id)
      );

    if (property) {

      property.images =
        property.images.map(
          (img) =>
            img.startsWith("/")
              ? img
              : "/" + img
        );
    }
  }

  /* =========================================
     NOT FOUND
  ========================================= */
  if (!property) {

    return (
      <div className="text-center mt-10 text-xl text-red-500">
        Property not found ❌
      </div>
    );
  }

  return (
    <div className="section-card max-w-6xl mx-auto px-4 py-8">

      <div className="grid md:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="md:col-span-2">

          {/* IMAGES */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">

            {property.images?.map(
              (
                img,
                idx
              ) => (

                <img
                  key={idx}
                  src={img}
                  alt="Property"
                  className="w-full h-48 object-cover rounded-xl shadow"
                />
              )
            )}

          </div>

          {/* TITLE */}
          <h1 className="text-3xl font-bold">
            {property.title}
          </h1>

          {/* LOCATION */}
          <p className="text-gray-600 mb-4">
            📍{" "}
            {property.address ||
              property.location}
          </p>

          {/* ABOUT */}
          <h2 className="text-xl font-semibold mb-2">
            About this property
          </h2>

          <p className="text-gray-700 mb-6">
            {
              property.description
            }
          </p>

          {/* PROPERTY DETAILS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 text-sm">

            <p>
              <strong>
                Type:
              </strong>{" "}
              {property.propertyType ||
                property.type}
            </p>

            <p>
              <strong>
                Area:
              </strong>{" "}
              {property.area} sq ft
            </p>

            <p>
              <strong>
                Bedrooms:
              </strong>{" "}
              {property.bedrooms}
            </p>

            <p>
              <strong>
                Bathrooms:
              </strong>{" "}
              {property.bathrooms}
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {property.status ||
                "Available"}
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <aside className="bg-gray-50 p-6 rounded-2xl border shadow-sm h-fit">

          {/* PRICE */}
          <div className="text-3xl font-bold text-red-500">
            ₹ {property.price}
          </div>

          <div className="text-sm text-gray-600">
            {
              property.bedrooms
            }{" "}
            bd •{" "}
            {
              property.bathrooms
            }{" "}
            ba •{" "}
            {property.area} sqft
          </div>

          {/* MONTHS */}
          <div className="mt-6">

            <label className="font-semibold text-sm">
              Select Months of Rent
            </label>

            <select
              value={months}
              onChange={(
                e
              ) =>
                setMonths(
                  Number(
                    e.target.value
                  )
                )
              }
              className="w-full border mt-1 p-2 rounded-lg"
            >

              {[
                1,
                2,
                3,
                4,
                5,
                6,
              ].map((m) => (

                <option
                  key={m}
                  value={m}
                >
                  {m} month
                  {m > 1
                    ? "s"
                    : ""}
                </option>
              ))}

            </select>

          </div>

          {/* PAYMENT SECTION */}
          <div className="mt-6">

            <h3 className="text-lg font-semibold mb-3">
              Total Payment
            </h3>

            <p className="text-gray-600 mb-4">
              Security Deposit
              = 1 Month Rent
              <br />
              Rent = {months}{" "}
              Month(s)
            </p>

            {/* PAYMENT OPTIONS */}
            {property._id ? (

              <div className="space-y-5">

                {/* =====================================
                    RAZORPAY PAYMENT
                ===================================== */}
                <div className="bg-white border rounded-xl p-4 shadow-sm">

                  <h4 className="font-semibold text-lg mb-2">
                    Pay with Razorpay
                  </h4>

                  <p className="text-sm text-gray-500 mb-4">
                    Traditional INR payment using cards, UPI, wallets and net banking.
                  </p>

                  <PaymentFlow
                    propertyId={
                      property._id
                    }
                    months={months}
                    onSuccess={() =>
                      console.log(
                        "Razorpay payment completed"
                      )
                    }
                  />

                </div>

                {/* =====================================
                    BLOCKCHAIN PAYMENT
                ===================================== */}
                <div className="bg-gray-900 text-white rounded-xl p-5 shadow-lg">

                  <h4 className="font-semibold text-lg mb-2">
                    Pay with MetaMask (Escrow)
                  </h4>

                  <p className="text-sm text-gray-300 mb-4">
                    Lock your security deposit inside blockchain escrow smart contracts.
                  </p>

                  {/* BENEFITS */}
                  <div className="space-y-2 text-sm text-gray-300 mb-5">

                    <p>
                      ✅ Decentralized escrow
                    </p>

                    <p>
                      ✅ Immutable agreements
                    </p>

                    <p>
                      ✅ On-chain refunds
                    </p>

                    <p>
                      ✅ MetaMask protected
                    </p>

                  </div>

                  {/* PAY BUTTON */}
                  <button
                    onClick={async () => {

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

                        // Dynamic Web3 Import
                        const Web3 =
                          (
                            await import(
                              "web3"
                            )
                          ).default;

                        const web3 =
                          new Web3(
                            window.ethereum
                          );

                        // Dynamic ABI Import
                        const {
                          RENTAL_ESCROW_ABI,
                        } =
                          await import(
                            "../contracts/RentalEscrowABI"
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

                        // Smart Contract
                        const contract =
                          new web3.eth.Contract(
                            RENTAL_ESCROW_ABI,
                            property.contractAddress
                          );

                        // Example ETH amount
                        // Replace with real conversion later
                        const depositETH =
                          "0.01";

                        const valueWei =
                          web3.utils.toWei(
                            depositETH,
                            "ether"
                          );

                        // BLOCKCHAIN ESCROW DEPOSIT
                        const tx =
                          await contract.methods
                            .deposit()
                            .send({
                              from:
                                wallet,

                              value:
                                valueWei,
                            });

                        console.log(
                          "BLOCKCHAIN DEPOSIT SUCCESS",
                          tx
                        );

                        alert(
                          "Deposit locked successfully in blockchain escrow"
                        );

                      } catch (error) {

                        console.error(
                          error
                        );

                        alert(
                          "Blockchain payment failed"
                        );
                      }
                    }}
                    className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-200 transition"
                  >
                    Pay On-Chain with MetaMask
                  </button>

                </div>

              </div>

            ) : (

              <div className="text-red-500 text-sm mt-4">
                Payment unavailable for sample properties
              </div>

            )}

          </div>

        </aside>

      </div>

    </div>
  );
}