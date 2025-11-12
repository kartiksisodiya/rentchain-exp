import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PropertyCard from "../components/PropertyCard";
import SubmitProperty from "../pages/SubmitProperty";

export default function LandlordPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("listings");
  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isTenantMode, setIsTenantMode] = useState(false);

  // ✅ Toggle landlord ↔ tenant (fixed)
  const handleToggle = () => {
    setIsTenantMode((prev) => {
      const newMode = !prev;
      setTimeout(() => {
        navigate(newMode ? "/tenant" : "/landlord");
      }, 300);
      return newMode;
    });
  };

  // ✅ Fetch landlord properties
  const fetchProperties = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/v1/properties/my", {
        withCredentials: true,
      });

      // Normalize image URLs
      setProperties(
        res.data.properties.map((p) => ({
          ...p,
          images: p.images?.map((img) =>
            img.startsWith("http") ? img : `http://localhost:4000/${img}`
          ),
        }))
      );
    } catch (err) {
      console.error(err);
      alert("Error loading properties");
    }
  };

  // ✅ Delete property
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/v1/properties/${id}`, {
        withCredentials: true,
      });
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting property");
    }
  };

  // ✅ Fetch tenant requests
  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/v1/requests", {
        withCredentials: true,
      });
      setRequests(res.data.requests || []);
    } catch (err) {
      console.error("Error fetching requests");
    }
  };

  useEffect(() => {
    fetchProperties();
    fetchRequests();
  }, []);

  const fadeSlide = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.35 },
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-10">
      {/* Header */}
      <section className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Manage Your Properties Effortlessly
          </h1>
          <p className="text-gray-500 mt-2">
            Add, review, and handle tenant requests all in one place.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${!isTenantMode ? "text-red-500" : "text-gray-500"}`}>
            Landlord
          </span>

          <div
            onClick={handleToggle}
            className={`w-14 h-7 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition-all duration-300 ${
              isTenantMode ? "bg-red-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                isTenantMode ? "translate-x-7" : "translate-x-0"
              }`}
            ></div>
          </div>

          <span className={`text-sm font-medium ${isTenantMode ? "text-red-500" : "text-gray-500"}`}>
            Tenant
          </span>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex justify-center mb-6">
        <div className="flex space-x-2 bg-white rounded-full shadow-md p-1">
          {[
            { id: "listings", label: "My Listings" },
            { id: "add", label: "Add Property" },
            { id: "requests", label: "Tenant Requests" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full transition-all ${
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

      {/* Content */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <AnimatePresence mode="wait">

          {/* My Listings */}
          {activeTab === "listings" && (
            <motion.section key="listings" {...fadeSlide} className="space-y-4">
              <h3 className="text-2xl font-bold mb-4">My Listings</h3>

              {properties.length ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <motion.div key={property._id} whileHover={{ scale: 1.02 }} className="relative">
                      {/* ✅ Fixed prop name */}
                      <PropertyCard p={property} />

                      {/* Edit */}
                      <button
                        onClick={() => navigate(`/landlord/edit/${property._id}`)}
                        className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(property._id)}
                        className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center">
                  No properties yet. Add one to get started!
                </p>
              )}
            </motion.section>
          )}

          {/* Add Property */}
          {activeTab === "add" && (
            <motion.section key="add" {...fadeSlide} className="max-w-3xl mx-auto space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Add a New Property</h3>
                <p className="text-gray-500">Fill out the details below to list your property.</p>
              </div>
              <SubmitProperty setProperties={setProperties} />
            </motion.section>
          )}

          {/* Tenant Requests */}
          {activeTab === "requests" && (
            <motion.section key="requests" {...fadeSlide} className="space-y-4">
              <h3 className="text-2xl font-bold mb-4">Tenant Requests</h3>

              {requests.length ? (
                requests.map((req) => (
                  <motion.div
                    key={req._id}
                    whileHover={{ scale: 1.01 }}
                    className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex justify-between items-center shadow-sm"
                  >
                    <div>
                      <p className="font-semibold">{req.tenant?.name}</p>
                      <p className="text-gray-600 text-sm">{req.message}</p>
                    </div>

                    <div className="space-x-2">
                      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg">
                        Accept
                      </button>
                      <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg">
                        Reject
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-gray-500 text-center">No tenant requests yet.</p>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
