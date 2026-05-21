// import React, { useContext, useEffect, useState } from "react";
// import { Routes, Route, useLocation, Navigate } from "react-router-dom";
// import axios from "axios";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import { Context } from "./main";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import PropertyDetail from "./pages/PropertyDetail";
// import Category from "./pages/Category";
// import SubmitProperty from "./pages/SubmitProperty";
// import TenantPage from "./pages/TenantPage";
// import LandlordPage from "./pages/LandlordPage";
// import LandlordMyListings from "./pages/LandlordMyListings"; // ✅ new
// import EditProperty from "./pages/EditProperty";             // ✅ new
// import ProfilePage from "./pages/ProfilePage";
// import AppointmentsPage from "./pages/AppointmentsPage";
// import Auth from "./pages/Auth";
// import ForgotPassword from "./pages/ForgotPassword";
// import ResetPassword from "./pages/ResetPassword";
// import OtpVerification from "./pages/OtpVerification";

// import sampleProperties from "./data/sampleProperties";

// const App = () => {
//   const { isAuthenticated, setIsAuthenticated, user, setUser } = useContext(Context);
//   const location = useLocation();
//   const [properties, setProperties] = useState([]);

//   // ✅ Fetch logged-in user
//   useEffect(() => {
//     const getUser = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/user/me", {
//           withCredentials: true,
//         });
//         setUser(res.data.user);
//         setIsAuthenticated(true);
//       } catch {
//         setUser(null);
//         setIsAuthenticated(false);
//       }
//     };
//     getUser();
//   }, []);

//   // ✅ Fetch properties
//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/properties");
//         const backendProperties = res.data.properties.map((p) => ({
//           ...p,
//           images:
//             p.images.length > 0
//               ? p.images.map((img) => `http://localhost:4000/${img}`)
//               : ["/sample/placeholder.jpg"],
//         }));

//         const merged = [
//           ...backendProperties,
//           ...sampleProperties.filter(
//             (sp) =>
//               !backendProperties.some(
//                 (bp) =>
//                   String(bp._id) === String(sp._id) ||
//                   String(bp._id) === String(sp.id)
//               )
//           ),
//         ];
//         setProperties(merged);
//       } catch (err) {
//         console.error("Failed to fetch properties:", err);
//         setProperties(sampleProperties);
//       }
//     };
//     fetchProperties();
//   }, []);

//   // ✅ Hide layout for auth pages
//   const hideLayout =
//     location.pathname.startsWith("/auth") ||
//     location.pathname.startsWith("/otp-verification") ||
//     location.pathname.startsWith("/password");

//   // ✅ Simple route protection
//   const ProtectedRoute = ({ children, role }) => {
//     if (!isAuthenticated) return <Navigate to="/auth" replace />;
//     if (role && user?.role !== role) return <Navigate to="/" replace />;
//     return children;
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {!hideLayout && <Navbar />}
//       <main className="flex-1 container mx-auto px-4 py-8">
//         <Routes>
//           {/* Public Routes */}
//           <Route
//             path="/"
//             element={<Home properties={properties} setProperties={setProperties} />}
//           />
//           <Route path="/about" element={<About />} />
//           <Route path="/property/:id" element={<PropertyDetail properties={properties} />} />
//           <Route path="/category/:loc" element={<Category />} />
//           <Route path="/tenant" element={<TenantPage />} />

//           {/* ✅ Protected Landlord Routes */}
//           <Route
//             path="/landlord"
//             element={
//               <ProtectedRoute role="landlord">
//                 <LandlordPage />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/submit"
//             element={
//               <ProtectedRoute role="landlord">
//                 <SubmitProperty setProperties={setProperties} />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/landlord/my-listings"
//             element={
//               <ProtectedRoute role="landlord">
//                 <LandlordMyListings />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/edit-property/:id"
//             element={
//               <ProtectedRoute role="landlord">
//                 <EditProperty />
//               </ProtectedRoute>
//             }
//           />

//           {/* ✅ Other Authenticated Routes */}
//           <Route
//             path="/profile"
//             element={
//               <ProtectedRoute>
//                 <ProfilePage />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/appointments"
//             element={
//               <ProtectedRoute>
//                 <AppointmentsPage />
//               </ProtectedRoute>
//             }
//           />

//           {/* Auth Routes */}
//           <Route path="/auth" element={<Auth />} />
//           <Route path="/otp-verification/:email/:phone" element={<OtpVerification />} />
//           <Route path="/password/forgot" element={<ForgotPassword />} />
//           <Route path="/password/reset/:token" element={<ResetPassword />} />
//         </Routes>

//         <ToastContainer theme="colored" />
//       </main>
//       {!hideLayout && <Footer />}
//     </div>
//   );
// };

// export default App;
import React, { useContext, useState, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Context } from "./main";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import TenantPage from "./pages/TenantPage";
import LandlordPage from "./pages/LandlordPage";
import SubmitProperty from "./pages/SubmitProperty";
import PropertyDetail from "./pages/PropertyDetail";
import EditProperty from "./pages/EditProperty";
import LandlordMyListings from "./pages/LandlordMyListings";
import ProfilePage from "./pages/ProfilePage";
import AppointmentsPage from "./pages/AppointmentsPage";
import Auth from "./pages/Auth";
import OtpVerification from "./pages/OtpVerification";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import About from "./pages/About";
import Faq from "./pages/Faq";
import MyBookings from "./pages/MyBookings";
import LandlordBookings from "./pages/LandlordBookings";

import sampleProperties from "./data/sampleProperties";

export default function App() {
  const { user, isAuthenticated } = useContext(Context);
  const location = useLocation();
  const [properties, setProperties] = useState([]);

  // fetch properties once, normalize images
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/properties");
        const mapped = (res.data.properties || []).map((p) => ({
          ...p,
          id: p._id || p.id,
          images: p.images?.length
            ? p.images.map((img) =>
                img.startsWith("http") ? img : `http://localhost:4000/${img}`,
              )
            : ["/sample/placeholder.jpg"],
        }));
        // merge with sampleProperties if desired
        setProperties(mapped);
      } catch (err) {
        console.error("Failed to load properties", err);
        setProperties(sampleProperties);
      }
    };
    fetchProperties();
  }, []);

  const hideLayout =
    location.pathname.startsWith("/auth") ||
    location.pathname.startsWith("/otp-verification") ||
    location.pathname.startsWith("/password");

  const ProtectedRoute = ({ children, role }) => {
    if (!isAuthenticated) return <Navigate to="/auth" replace />;
    if (role && user?.role !== role) return <Navigate to="/" replace />;
    return children;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {!hideLayout && <Navbar />}
      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home properties={properties} />} />
          <Route
            path="/tenant"
            element={
              <TenantPage
                properties={properties}
                setProperties={setProperties}
              />
            }
          />
          <Route
            path="/property/:id"
            element={<PropertyDetail properties={properties} />}
          />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />

          <Route path="/auth" element={<Auth />} />
          <Route
            path="/otp-verification/:email/:phone"
            element={<OtpVerification />}
          />
          <Route path="/password/forgot" element={<ForgotPassword />} />
          <Route path="/password/reset/:token" element={<ResetPassword />} />
          <Route path="/landlord-bookings" element={<LandlordBookings />} />
          <Route
            path="/landlord"
            element={
              <ProtectedRoute role="landlord">
                <LandlordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/submit"
            element={
              <ProtectedRoute role="landlord">
                <SubmitProperty setProperties={setProperties} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-property/:id"
            element={
              <ProtectedRoute role="landlord">
                <EditProperty />
              </ProtectedRoute>
            }
          />
          <Route
            path="/landlord/my-listings"
            element={
              <ProtectedRoute role="landlord">
                <LandlordMyListings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <AppointmentsPage />
              </ProtectedRoute>
            }
          />
        </Routes>

        <ToastContainer theme="colored" />
      </main>
      {!hideLayout && <Footer />}
    </div>
  );
}
