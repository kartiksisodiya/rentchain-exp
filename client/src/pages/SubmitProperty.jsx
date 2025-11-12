import React, { useState } from "react";
import axios from "axios";

export default function SubmitProperty({ setProperties }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    address: "",
    propertyType: "apartment",
    listingType: "rent",
    bedrooms: 1,
    bathrooms: 1,
    images: [] // store selected files here
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      setForm({ ...form, images: files });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (const key in form) {
      if (key === "images") {
        for (let i = 0; i < form.images.length; i++) {
          formData.append("images", form.images[i]);
        }
      } else {
        formData.append(key, form[key]);
      }
    }

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/properties",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
      );

      // Update parent state to immediately show new property
      setProperties((prev) => [
        {
          ...res.data.property,
          images: res.data.property.images.map((img) => `http://localhost:4000/${img}`)
        },
        ...prev
      ]);

      // Reset form
      setForm({
        title: "",
        description: "",
        price: "",
        location: "",
        address: "",
        propertyType: "apartment",
        listingType: "rent",
        bedrooms: 1,
        bathrooms: 1,
        images: []
      });
    } catch (err) {
      console.error(err);
      alert("Error submitting property");
    }
  };

  return (
    <div className="max-w-3xl mx-auto section-card space-y-6">
      <h2 className="text-2xl font-bold mb-4">Post a property for sale or rent</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title & Description */}
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Listing title"
          className="w-full p-3 border rounded"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-3 border rounded"
          required
        />

        {/* Price & Location */}
        <div className="grid grid-cols-2 gap-3">
          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price (₹)"
            type="number"
            min="0"
            className="p-3 border rounded"
            required
          />
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="City / Location"
            className="p-3 border rounded"
            required
          />
        </div>

        {/* Listing Type & Property Type */}
        <div className="grid grid-cols-2 gap-3">
          <select
            name="listingType"
            value={form.listingType}
            onChange={handleChange}
            className="p-3 border rounded"
            required
          >
            <option value="rent">Rent</option>
            <option value="sale">Sale</option>
          </select>
          <select
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
            className="p-3 border rounded"
          >
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="studio">Studio</option>
            <option value="land">Land</option>
          </select>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div className="grid grid-cols-2 gap-3">
          <input
            name="bedrooms"
            value={form.bedrooms}
            onChange={handleChange}
            type="number"
            min="1"
            className="p-3 border rounded"
            placeholder="Bedrooms"
          />
          <input
            name="bathrooms"
            value={form.bathrooms}
            onChange={handleChange}
            type="number"
            min="1"
            className="p-3 border rounded"
            placeholder="Bathrooms"
          />
        </div>

        {/* Images */}
        <div>
          <label className="block mb-2 font-medium">Images</label>
          <input type="file" name="images" multiple onChange={handleChange} />
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

// import React, { useState } from 'react'

// export default function SubmitProperty() {
//   const [form, setForm] = useState({
//     title: '',
//     description: '',
//     price: '',
//     location: '',
//     address: '',
//     propertyType: 'apartment',
//     listingType: 'rent',
//     bedrooms: 1,
//     bathrooms: 1
//   })

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     // frontend-only demo: show the payload
//     alert('Property submitted (demo):\n' + JSON.stringify(form, null, 2))
//     setForm({
//       title: '',
//       description: '',
//       price: '',
//       location: '',
//       address: '',
//       propertyType: 'apartment',
//       listingType: 'rent',
//       bedrooms: 1,
//       bathrooms: 1
//     })
//   }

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
//           <label className="block mb-2 font-medium">Images (demo only)</label>
//           <input type="file" multiple className="w-full" />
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
//   )
// }
