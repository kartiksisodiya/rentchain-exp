// src/pages/EditProperty.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    address: "",
    bedrooms: 1,
    bathrooms: 1,
    propertyType: "apartment",
    listingType: "rent",
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4000/api/v1/properties/${id}`, {
          withCredentials: true,
        });
        setForm(data.property);
      } catch (err) {
        console.error(err);
        alert("Failed to load property");
      }
    };
    fetchProperty();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:4000/api/v1/properties/${id}`, form, {
        withCredentials: true,
      });
      alert("Property updated successfully");
      navigate("/landlord");
    } catch (err) {
      console.error(err);
      alert("Failed to update property");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Property</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { name: "title", label: "Title" },
          { name: "description", label: "Description" },
          { name: "price", label: "Price" },
          { name: "location", label: "Location" },
          { name: "address", label: "Address" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-gray-700">{field.label}</label>
            <input
              type="text"
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>
        ))}

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700">Bedrooms</label>
            <input
              type="number"
              name="bedrooms"
              value={form.bedrooms}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700">Bathrooms</label>
            <input
              type="number"
              name="bathrooms"
              value={form.bathrooms}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700">Property Type</label>
            <select
              name="propertyType"
              value={form.propertyType}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-gray-700">Listing Type</label>
            <select
              name="listingType"
              value={form.listingType}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            >
              <option value="rent">Rent</option>
              <option value="sale">Sale</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
        >
          Update Property
        </button>
      </form>
    </div>
  );
}
