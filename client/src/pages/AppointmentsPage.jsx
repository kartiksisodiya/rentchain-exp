// import React, { useEffect, useState } from "react";
// import {
//   getUserAppointments,
//   bookAppointment,
//   cancelAppointment,
//   getAllProperties,
// } from "../services/api";

// export default function AppointmentsPage() {
//   const [appointments, setAppointments] = useState([]);
//   const [properties, setProperties] = useState([]);
//   const [selectedProperty, setSelectedProperty] = useState("");
//   const [time, setTime] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");
//   const userId = localStorage.getItem("userId"); // ✅ ensure userId is stored after login

//   // ==========================
//   // Fetch appointments + properties
//   // ==========================
//   useEffect(() => {
//     const fetchData = async () => {
//       if (!userId) {
//         setMessage("⚠️ Please log in to view your appointments.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const [apptRes, propRes] = await Promise.all([
//           getUserAppointments(userId),
//           getAllProperties(),
//         ]);
//         setAppointments(apptRes.appointments || []);
//         setProperties(propRes.properties || []);
//       } catch (err) {
//         setMessage("❌ Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [userId]);

//   // ==========================
//   // Book Appointment
//   // ==========================
//   const handleBook = async () => {
//     if (!selectedProperty || !time) {
//       alert("Please select property and time");
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await bookAppointment({
//         propertyId: selectedProperty,
//         userId,
//         time,
//       });
//       alert(res.message || "✅ Appointment booked successfully!");
//       const updated = await getUserAppointments(userId);
//       setAppointments(updated.appointments || []);
//       setSelectedProperty("");
//       setTime("");
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Failed to book appointment");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==========================
//   // Cancel Appointment
//   // ==========================
//   const handleCancel = async (id) => {
//     if (!window.confirm("Cancel this appointment?")) return;

//     try {
//       await cancelAppointment(id);
//       setAppointments((prev) => prev.filter((a) => a._id !== id));
//       setMessage("✅ Appointment cancelled successfully.");
//     } catch (err) {
//       setMessage(err.response?.data?.message || "❌ Failed to cancel appointment");
//     }
//   };

//   if (loading)
//     return <div className="text-center mt-10 text-gray-500">Loading...</div>;

//   return (
//     <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow">
//       <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
//         My Appointments
//       </h1>

//       {/* --------------------------
//       📅 Book New Appointment
//       --------------------------- */}
//       <div className="bg-gray-50 p-4 rounded-lg mb-8 shadow-sm">
//         <h2 className="text-lg font-semibold mb-3 text-gray-700">
//           Book New Appointment
//         </h2>

//         <select
//           className="w-full p-2 border rounded mb-3"
//           value={selectedProperty}
//           onChange={(e) => setSelectedProperty(e.target.value)}
//         >
//           <option value="">Select Property</option>
//           {properties.map((prop) => (
//             <option key={prop._id} value={prop._id}>
//               {prop.title} - {prop.location}
//             </option>
//           ))}
//         </select>

//         <input
//           type="datetime-local"
//           className="w-full p-2 border rounded mb-3"
//           value={time}
//           onChange={(e) => setTime(e.target.value)}
//         />

//         <button
//           onClick={handleBook}
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
//           disabled={loading}
//         >
//           {loading ? "Booking..." : "Book Appointment"}
//         </button>
//       </div>

//       {/* --------------------------
//       📋 Existing Appointments
//       --------------------------- */}
//       {appointments.length === 0 ? (
//         <p className="text-center text-gray-500">No appointments booked yet.</p>
//       ) : (
//         <div className="space-y-4">
//           {appointments.map((appt) => (
//             <div
//               key={appt._id}
//               className="p-4 border rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 hover:shadow transition"
//             >
//               <div>
//                 <h2 className="font-semibold text-lg text-gray-800">
//                   {appt.propertyId?.title || "Property"}
//                 </h2>
//                 <p className="text-sm text-gray-600">
//                   📍 {appt.propertyId?.location || "N/A"}
//                 </p>
//                 <p className="text-sm mt-1">
//                   ⏰ {new Date(appt.time).toLocaleString()}
//                 </p>
//                 <p className="text-sm">
//                   💰 ₹{appt.propertyId?.price || "N/A"}
//                 </p>
//                 <p className="text-sm">
//                   Status:{" "}
//                   <span className="font-medium text-blue-600">
//                     {appt.status || "Pending"}
//                   </span>
//                 </p>
//               </div>

//               <button
//                 onClick={() => handleCancel(appt._id)}
//                 className="mt-3 md:mt-0 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
//               >
//                 Cancel
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {message && (
//         <p className="text-sm text-center text-gray-600 mt-4">{message}</p>
//       )}
//     </div>
//   );
// }
import React, { useEffect, useState, useContext } from "react";
import { Context } from "../main";
import { getUserAppointments, getAllProperties, bookAppointment, cancelAppointment } from "../services/api";
import axios from "axios";

export default function AppointmentsPage() {
  const { user } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const [apptRes, propRes] = await Promise.all([
          axios.get(`http://localhost:4000/api/v1/appointments/user/${user._id}`, { withCredentials: true }).catch(() => ({ data: { appointments: [] } })),
          axios.get("http://localhost:4000/api/v1/properties", { withCredentials: true }),
        ]);
        setAppointments(apptRes.data.appointments || []);
        setProperties((propRes.data.properties || []).map((p) => ({ ...p, id: p._id })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const handleBook = async () => {
    if (!selectedProperty || !time) return alert("Select property & time");
    try {
      setLoading(true);
      await axios.post("http://localhost:4000/api/v1/appointments", { propertyId: selectedProperty, userId: user._id, time }, { withCredentials: true });
      const res = await axios.get(`http://localhost:4000/api/v1/appointments/user/${user._id}`, { withCredentials: true });
      setAppointments(res.data.appointments || []);
      setSelectedProperty("");
      setTime("");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel appointment?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/v1/appointments/${id}`, { withCredentials: true });
      setAppointments((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      alert("Cancel failed");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold text-center">My Appointments</h1>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow-sm">
        <select className="w-full p-2 border rounded mb-3" value={selectedProperty} onChange={(e) => setSelectedProperty(e.target.value)}>
          <option value="">Select Property</option>
          {properties.map((p) => <option key={p._id} value={p._id}>{p.title} - {p.location}</option>)}
        </select>

        <input type="datetime-local" className="w-full p-2 border rounded mb-3" value={time} onChange={(e) => setTime(e.target.value)} />
        <button onClick={handleBook} className="w-full bg-blue-600 text-white p-2 rounded">Book Appointment</button>
      </div>

      <div className="mt-6 space-y-4">
        {appointments.map((appt) => (
          <div key={appt._id} className="p-4 border rounded-lg flex justify-between bg-gray-50">
            <div>
              <h2 className="font-semibold">{appt.propertyId?.title || "Property"}</h2>
              <p>📍 {appt.propertyId?.location || "N/A"}</p>
              <p>⏰ {new Date(appt.time).toLocaleString()}</p>
              <p>Status: {appt.status}</p>
            </div>
            <button onClick={() => handleCancel(appt._id)} className="bg-red-500 text-white px-4 py-2 rounded">Cancel</button>
          </div>
        ))}
      </div>
    </div>
  );
}
