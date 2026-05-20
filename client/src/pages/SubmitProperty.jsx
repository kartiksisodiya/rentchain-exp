// import React, { useState } from "react";
// import axios from "axios";

// export default function SubmitProperty({ setProperties }) {
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     price: "",
//     location: "",
//     address: "",
//     propertyType: "apartment",
//     listingType: "rent",
//     bedrooms: 1,
//     bathrooms: 1,
//     images: [] // store selected files here
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "images") {
//       setForm({ ...form, images: files });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     for (const key in form) {
//       if (key === "images") {
//         for (let i = 0; i < form.images.length; i++) {
//           formData.append("images", form.images[i]);
//         }
//       } else {
//         formData.append(key, form[key]);
//       }
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:4000/api/v1/properties",
//         formData,
//         { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
//       );

//       // Update parent state to immediately show new property
//       setProperties((prev) => [
//         {
//           ...res.data.property,
//           images: res.data.property.images.map((img) => `http://localhost:4000/${img}`)
//         },
//         ...prev
//       ]);

//       // Reset form
//       setForm({
//         title: "",
//         description: "",
//         price: "",
//         location: "",
//         address: "",
//         propertyType: "apartment",
//         listingType: "rent",
//         bedrooms: 1,
//         bathrooms: 1,
//         images: []
//       });
//     } catch (err) {
//       console.error(err);
//       alert("Error submitting property");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto section-card space-y-6">
//       <h2 className="text-2xl font-bold mb-4">Post a property for sale or rent</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Title & Description */}
//         <input
//           name="title"
//           value={form.title}
//           onChange={handleChange}
//           placeholder="Listing title"
//           className="w-full p-3 border rounded"
//           required
//         />
//         <textarea
//           name="description"
//           value={form.description}
//           onChange={handleChange}
//           placeholder="Description"
//           className="w-full p-3 border rounded"
//           required
//         />

//         {/* Price & Location */}
//         <div className="grid grid-cols-2 gap-3">
//           <input
//             name="price"
//             value={form.price}
//             onChange={handleChange}
//             placeholder="Price (₹)"
//             type="number"
//             min="0"
//             className="p-3 border rounded"
//             required
//           />
//           <input
//             name="location"
//             value={form.location}
//             onChange={handleChange}
//             placeholder="City / Location"
//             className="p-3 border rounded"
//             required
//           />
//         </div>

//         {/* Listing Type & Property Type */}
//         <div className="grid grid-cols-2 gap-3">
//           <select
//             name="listingType"
//             value={form.listingType}
//             onChange={handleChange}
//             className="p-3 border rounded"
//             required
//           >
//             <option value="rent">Rent</option>
//             <option value="sale">Sale</option>
//           </select>
//           <select
//             name="propertyType"
//             value={form.propertyType}
//             onChange={handleChange}
//             className="p-3 border rounded"
//           >
//             <option value="apartment">Apartment</option>
//             <option value="house">House</option>
//             <option value="studio">Studio</option>
//             <option value="land">Land</option>
//           </select>
//         </div>

//         {/* Bedrooms & Bathrooms */}
//         <div className="grid grid-cols-2 gap-3">
//           <input
//             name="bedrooms"
//             value={form.bedrooms}
//             onChange={handleChange}
//             type="number"
//             min="1"
//             className="p-3 border rounded"
//             placeholder="Bedrooms"
//           />
//           <input
//             name="bathrooms"
//             value={form.bathrooms}
//             onChange={handleChange}
//             type="number"
//             min="1"
//             className="p-3 border rounded"
//             placeholder="Bathrooms"
//           />
//         </div>

//         {/* Images */}
//         <div>
//           <label className="block mb-2 font-medium">Images</label>
//           <input type="file" name="images" multiple onChange={handleChange} />
//         </div>

//         {/* Submit */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// // import React, { useState } from 'react'

// // export default function SubmitProperty() {
// //   const [form, setForm] = useState({
// //     title: '',
// //     description: '',
// //     price: '',
// //     location: '',
// //     address: '',
// //     propertyType: 'apartment',
// //     listingType: 'rent',
// //     bedrooms: 1,
// //     bathrooms: 1
// //   })

// //   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

// //   const handleSubmit = (e) => {
// //     e.preventDefault()
// //     // frontend-only demo: show the payload
// //     alert('Property submitted (demo):\n' + JSON.stringify(form, null, 2))
// //     setForm({
// //       title: '',
// //       description: '',
// //       price: '',
// //       location: '',
// //       address: '',
// //       propertyType: 'apartment',
// //       listingType: 'rent',
// //       bedrooms: 1,
// //       bathrooms: 1
// //     })
// //   }

// //   return (
// //     <div className="max-w-3xl mx-auto section-card space-y-6">
// //       <h2 className="text-2xl font-bold mb-4">Post a property for sale or rent</h2>
// //       <form onSubmit={handleSubmit} className="space-y-4">
// //         {/* Title & Description */}
// //         <input
// //           name="title"
// //           value={form.title}
// //           onChange={handleChange}
// //           placeholder="Listing title"
// //           className="w-full p-3 border rounded"
// //           required
// //         />
// //         <textarea
// //           name="description"
// //           value={form.description}
// //           onChange={handleChange}
// //           placeholder="Description"
// //           className="w-full p-3 border rounded"
// //           required
// //         />

// //         {/* Price & Location */}
// //         <div className="grid grid-cols-2 gap-3">
// //           <input
// //             name="price"
// //             value={form.price}
// //             onChange={handleChange}
// //             placeholder="Price (₹)"
// //             type="number"
// //             min="0"
// //             className="p-3 border rounded"
// //             required
// //           />
// //           <input
// //             name="location"
// //             value={form.location}
// //             onChange={handleChange}
// //             placeholder="City / Location"
// //             className="p-3 border rounded"
// //             required
// //           />
// //         </div>

// //         {/* Listing Type & Property Type */}
// //         <div className="grid grid-cols-2 gap-3">
// //           <select
// //             name="listingType"
// //             value={form.listingType}
// //             onChange={handleChange}
// //             className="p-3 border rounded"
// //             required
// //           >
// //             <option value="rent">Rent</option>
// //             <option value="sale">Sale</option>
// //           </select>
// //           <select
// //             name="propertyType"
// //             value={form.propertyType}
// //             onChange={handleChange}
// //             className="p-3 border rounded"
// //           >
// //             <option value="apartment">Apartment</option>
// //             <option value="house">House</option>
// //             <option value="studio">Studio</option>
// //             <option value="land">Land</option>
// //           </select>
// //         </div>

// //         {/* Bedrooms & Bathrooms */}
// //         <div className="grid grid-cols-2 gap-3">
// //           <input
// //             name="bedrooms"
// //             value={form.bedrooms}
// //             onChange={handleChange}
// //             type="number"
// //             min="1"
// //             className="p-3 border rounded"
// //             placeholder="Bedrooms"
// //           />
// //           <input
// //             name="bathrooms"
// //             value={form.bathrooms}
// //             onChange={handleChange}
// //             type="number"
// //             min="1"
// //             className="p-3 border rounded"
// //             placeholder="Bathrooms"
// //           />
// //         </div>

// //         {/* Images */}
// //         <div>
// //           <label className="block mb-2 font-medium">Images (demo only)</label>
// //           <input type="file" multiple className="w-full" />
// //         </div>

// //         {/* Submit */}
// //         <div className="flex justify-end">
// //           <button
// //             type="submit"
// //             className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
// //           >
// //             Submit
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //   )
// // }
// src/pages/SubmitProperty.jsx
// SubmitProperty.jsx

import React, { useState, useContext } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";

export default function SubmitProperty() {
  const { user } = useContext(Context);

  const [form, setForm] = useState({
    title: "",
    description: "",
    pricePerMonth: "",
    securityDeposit: "",
    location: "",
    address: "",
    propertyType: "apartment",
    listingType: "rent",
    bedrooms: 1,
    bathrooms: 1,
  });

  const [images, setImages] = useState([]);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Image Upload
  const handleImageUpload = (e) => {
    setImages(Array.from(e.target.files));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || user.role !== "landlord") {
      return toast.error(
        "Only landlords can post properties"
      );
    }

    try {
      const fd = new FormData();

      // REQUIRED FIELDS
      fd.append("title", form.title);
      fd.append("description", form.description);

      // IMPORTANT FIX
      fd.append(
        "pricePerMonth",
        Number(form.pricePerMonth)
      );

      fd.append(
        "securityDeposit",
        Number(form.securityDeposit || 0)
      );

      fd.append("location", form.location);
      fd.append("address", form.address);

      fd.append("propertyType", form.propertyType);
      fd.append("listingType", form.listingType);

      fd.append(
        "bedrooms",
        Number(form.bedrooms)
      );

      fd.append(
        "bathrooms",
        Number(form.bathrooms)
      );

      // Images
      images.forEach((file) => {
        fd.append("images", file);
      });

      // DEBUG
      for (let pair of fd.entries()) {
        console.log(pair[0], pair[1]);
      }

      const res = await axios.post(
        "http://localhost:4000/api/v1/properties",
        fd,
        {
          withCredentials: true,
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(res.data);

      toast.success(
        "Property submitted successfully!"
      );

      // Reset Form
      setForm({
        title: "",
        description: "",
        pricePerMonth: "",
        securityDeposit: "",
        location: "",
        address: "",
        propertyType: "apartment",
        listingType: "rent",
        bedrooms: 1,
        bathrooms: 1,
      });

      setImages([]);
    } catch (error) {
      console.error(
        "SUBMIT PROPERTY ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to submit property"
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold text-center mb-6">
        Submit Property
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Property Title"
          className="w-full p-2 border rounded"
          value={form.title}
          onChange={handleChange}
          required
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          className="w-full p-2 border rounded"
          value={form.description}
          onChange={handleChange}
          required
        />

        {/* Price */}
        <input
          type="number"
          name="pricePerMonth"
          placeholder="Rent Per Month"
          className="w-full p-2 border rounded"
          value={form.pricePerMonth}
          onChange={handleChange}
          required
        />

        {/* Security Deposit */}
        <input
          type="number"
          name="securityDeposit"
          placeholder="Security Deposit"
          className="w-full p-2 border rounded"
          value={form.securityDeposit}
          onChange={handleChange}
        />

        {/* Location */}
        <input
          type="text"
          name="location"
          placeholder="City / Location"
          className="w-full p-2 border rounded"
          value={form.location}
          onChange={handleChange}
          required
        />

        {/* Address */}
        <textarea
          name="address"
          placeholder="Full Address"
          className="w-full p-2 border rounded"
          value={form.address}
          onChange={handleChange}
        />

        {/* Property Type */}
        <select
          name="propertyType"
          className="w-full p-2 border rounded"
          value={form.propertyType}
          onChange={handleChange}
        >
          <option value="apartment">
            Apartment
          </option>
          <option value="house">House</option>
          <option value="studio">Studio</option>
          <option value="land">Land</option>
        </select>

        {/* Listing Type */}
        <select
          name="listingType"
          className="w-full p-2 border rounded"
          value={form.listingType}
          onChange={handleChange}
        >
          <option value="rent">Rent</option>
          <option value="sale">Sale</option>
        </select>

        {/* Bedrooms */}
        <input
          type="number"
          name="bedrooms"
          className="w-full p-2 border rounded"
          value={form.bedrooms}
          onChange={handleChange}
          min="1"
        />

        {/* Bathrooms */}
        <input
          type="number"
          name="bathrooms"
          className="w-full p-2 border rounded"
          value={form.bathrooms}
          onChange={handleChange}
          min="1"
        />

        {/* Images */}
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Property
        </button>
      </form>
    </div>
  );
}