// import React, { useState } from 'react'
// import { useParams } from 'react-router-dom'
// import sampleData from "../data/sampleProperties";

// export default function PropertyDetail() {
//   const { id } = useParams()
//   const p = sampleData.find(x => String(x.id) === String(id)) || sampleData[0]
//   const [selectedTime, setSelectedTime] = useState('')

//   return (
//     <div className="section-card max-w-6xl mx-auto">
//       <div className="grid md:grid-cols-3 gap-6">
//         {/* Left: Images + Info */}
//         <div className="md:col-span-2">
//           {/* Image Gallery */}
//           <div className="grid grid-cols-2 gap-3 mb-4">
//             {p.images?.map((img, i) => (
//               <img key={i} src={img} alt={`img-${i}`} className="w-full h-48 object-cover rounded" />
//             ))}
//           </div>

//           {/* Basic Info */}
//           <h1 className="text-3xl font-bold">{p.title}</h1>
//           <p className="text-gray-500">{p.address}, {p.location}</p>

//           {/* Description */}
//           <div className="mt-4">
//             <h2 className="font-semibold text-lg mb-2">Description</h2>
//             <p className="text-gray-700">{p.description}</p>
//           </div>

//           {/* Property Details */}
//           <div className="mt-6 grid grid-cols-2 gap-4">
//             <div><strong>Type:</strong> {p.type}</div>
//             <div><strong>Area:</strong> {p.area} sqft</div>
//             <div><strong>Bedrooms:</strong> {p.bedrooms}</div>
//             <div><strong>Bathrooms:</strong> {p.bathrooms}</div>
//             <div><strong>Status:</strong> {p.status || "Available"}</div>
//             <div><strong>Posted On:</strong> {p.postedDate || "N/A"}</div>
//           </div>

//           {/* Amenities */}
//           {p.amenities && (
//             <div className="mt-6">
//               <h2 className="font-semibold text-lg mb-2">Amenities</h2>
//               <ul className="list-disc pl-6 text-gray-700">
//                 {p.amenities.map((a, i) => <li key={i}>{a}</li>)}
//               </ul>
//             </div>
//           )}
//         </div>

//         {/* Right: Pricing + Owner Info */}
//         <aside className="bg-gray-50 rounded p-6 shadow-sm">
//           <div className="text-3xl font-bold text-red-500">₹ {p.price}</div>
//           <div className="mt-4 text-sm">{p.bedrooms} bd • {p.bathrooms} ba • {p.area} sqft</div>

//           {/* Owner Info */}
//           <div className="mt-6">
//             <h3 className="font-semibold text-lg">Owner Details</h3>
//             <p className="mt-2"><strong>Name:</strong> {p.owner?.name || "N/A"}</p>
//             <p><strong>Email:</strong> {p.owner?.email || "N/A"}</p>
//             <p><strong>Phone:</strong> {p.owner?.phone || "N/A"}</p>
//           </div>

//           {/* Action Buttons */}
//           <div className="mt-6 space-y-3">
//             <button className="w-full py-3 bg-red-500 text-white rounded hover:bg-red-600 transition">
//               Book Appointment
//             </button>

//             <div className="flex gap-2">
//               <input
//                 type="time"
//                 value={selectedTime}
//                 onChange={(e) => setSelectedTime(e.target.value)}
//                 className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
//               />
//               <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
//                 Schedule
//               </button>
//             </div>

//             <button className="w-full py-3 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition">
//               💬 Chat with Owner
//             </button>

//             <button className="w-full py-3 bg-black text-white rounded hover:bg-gray-800 transition">
//               Contact Owner
//             </button>
//           </div>
//         </aside>
//       </div>
//     </div>
//   )
// }
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PropertyDetail({ properties, user }) {
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingMsg, setBookingMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const property = properties?.find(
    (p) => String(p._id || p.id) === String(id)
  );

  if (!property)
    return <div className="text-center mt-10 text-lg">Property not found ❌</div>;

  // ✅ Handle booking
  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime) {
      setBookingMsg("⚠️ Please select both date and time");
      return;
    }

    try {
      setLoading(true);

      const formattedDateTime = `${selectedDate}T${selectedTime}:00`;

      const res = await axios.post(
        "http://localhost:4000/api/appointments/book",
        {
          propertyId: property._id || property.id,
          userId: user?._id || "670a0e4e9f123abc12345678", // temporary fallback
          time: formattedDateTime, // send full ISO time string
        },
        { withCredentials: true }
      );

      setBookingMsg(res.data.message || "✅ Appointment booked successfully!");
      setSelectedDate("");
      setSelectedTime("");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "❌ Booking failed. Try again later.";
      setBookingMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-card max-w-6xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Side */}
        <div className="md:col-span-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
            {property.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`img-${i}`}
                className="w-full h-48 object-cover rounded-xl shadow-sm"
              />
            ))}
          </div>

          <h1 className="text-3xl font-bold mb-1">{property.title}</h1>
          <p className="text-gray-500 mb-4">
            📍 {property.address}, {property.location}
          </p>

          <h2 className="font-semibold text-lg mb-2">Description</h2>
          <p className="text-gray-700 mb-6">{property.description}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 mb-6">
            <div><strong>Type:</strong> {property.type}</div>
            <div><strong>Area:</strong> {property.area} sqft</div>
            <div><strong>Bedrooms:</strong> {property.bedrooms}</div>
            <div><strong>Bathrooms:</strong> {property.bathrooms}</div>
            <div><strong>Status:</strong> {property.status || "Available"}</div>
            <div><strong>Posted On:</strong> {property.postedDate || "N/A"}</div>
          </div>
        </div>

        {/* Right Side */}
        <aside className="bg-gray-50 p-6 rounded-2xl shadow-sm border border-gray-200">
          <div className="text-3xl font-bold text-red-500">
            ₹ {property.price}
          </div>
          <div className="mt-2 text-sm text-gray-600">
            {property.bedrooms} bd • {property.bathrooms} ba • {property.area} sqft
          </div>

          <div className="mt-6 border-t pt-4">
            <h3 className="font-semibold text-lg mb-2">Owner Details</h3>
            <p><strong>Name:</strong> {property.owner?.name || "N/A"}</p>
            <p><strong>Email:</strong> {property.owner?.email || "N/A"}</p>
            <p><strong>Phone:</strong> {property.owner?.phone || "N/A"}</p>
          </div>

          {/* 🗓 Appointment Booking */}
          <div className="mt-8 space-y-3">
            <h3 className="font-semibold text-md mb-2">Book Appointment</h3>

            {/* Date + Time Inputs */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
              />
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>

            {/* Book Button */}
            <button
              onClick={handleBookAppointment}
              disabled={loading}
              className={`w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

            {/* Feedback Message */}
            {bookingMsg && (
              <p
                className={`text-center text-sm mt-2 ${
                  bookingMsg.startsWith("✅")
                    ? "text-green-600"
                    : bookingMsg.startsWith("❌")
                    ? "text-red-600"
                    : "text-gray-700"
                }`}
              >
                {bookingMsg}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
