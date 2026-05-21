// import React, { useState } from "react";
// import sampleData from "../data/sampleProperties";
// import PropertyCard from "../components/PropertyCard";
// import { useNavigate } from "react-router-dom";

// export default function TenantPage() {
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState({ type: "All", price: "All" });
//   const [isLandlordMode, setIsLandlordMode] = useState(false);
//   const navigate = useNavigate();

//   const filtered = sampleData.filter((p) => {
//     const matchesSearch = p.location.toLowerCase().includes(search.toLowerCase());
//     const matchesType = filter.type === "All" || p.type === filter.type;
//     const matchesPrice =
//       filter.price === "All" ||
//       (filter.price === "Low" && p.price < 20000) ||
//       (filter.price === "Mid" && p.price >= 20000 && p.price <= 50000) ||
//       (filter.price === "High" && p.price > 50000);

//     return matchesSearch && matchesType && matchesPrice;
//   });

//   const popularCities = [
//     { name: "Delhi / NCR", image: "/images/delhi.jpg", count: "236,000+" },
//     { name: "Mumbai", image: "/images/mumbai.jpg", count: "64,000+" },
//     { name: "Bangalore", image: "/images/banglore.jpg", count: "64,000+" },
//     { name: "Pune", image: "/images/pune.jpg", count: "66,000+" },
//     { name: "Hyderabad", image: "/images/hyderabad.jpg", count: "31,000+" },
//     { name: "Kolkata", image: "/images/kolkata.jpg", count: "41,000+" },
//   ];

//   // when toggled, navigate to landlord page
//   const handleToggle = () => {
//     setIsLandlordMode(!isLandlordMode);
//     setTimeout(() => {
//       navigate(isLandlordMode ? "/tenant" : "/landlord");
//     }, 300);
//   };

//   return (
//     <div className="space-y-10">
//       {/* Header */}
//       <section className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl md:text-4xl font-bold">
//             Explore Real Estate in Popular Indian Cities
//           </h1>
//           <p className="text-gray-500 mt-2">
//             Find your next rental or purchase property
//           </p>
//         </div>

//         {/* Toggle Switch */}
//         <div className="flex items-center gap-3">
//           <span className={`text-sm font-medium ${!isLandlordMode ? "text-red-500" : "text-gray-500"}`}>
//             Tenant
//           </span>

//           <div
//             onClick={handleToggle}
//             className={`w-14 h-7 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition-all duration-300 ${
//               isLandlordMode ? "bg-red-500" : "bg-gray-300"
//             }`}
//           >
//             <div
//               className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
//                 isLandlordMode ? "translate-x-7" : "translate-x-0"
//               }`}
//             ></div>
//           </div>

//           <span className={`text-sm font-medium ${isLandlordMode ? "text-red-500" : "text-gray-500"}`}>
//             Landlord
//           </span>
//         </div>
//       </section>

//       {/* Search & Filters */}
//       <section className="flex flex-col sm:flex-row gap-4">
//         <input
//           type="text"
//           placeholder="Search by location"
//           className="border rounded p-2 flex-1"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <select
//           className="border rounded p-2"
//           value={filter.type}
//           onChange={(e) => setFilter({ ...filter, type: e.target.value })}
//         >
//           <option>All</option>
//           <option>Apartment</option>
//           <option>Villa</option>
//           <option>Studio</option>
//         </select>
//         <select
//           className="border rounded p-2"
//           value={filter.price}
//           onChange={(e) => setFilter({ ...filter, price: e.target.value })}
//         >
//           <option>All</option>
//           <option>Low</option>
//           <option>Mid</option>
//           <option>High</option>
//         </select>
//       </section>

//       {/* Popular Cities */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">Popular Cities</h2>
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
//           {popularCities.map((city, idx) => (
//             <div
//               key={idx}
//               onClick={() => setSearch(city.name)}
//               className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
//             >
//               <img
//                 src={city.image}
//                 alt={city.name}
//                 className="w-full h-32 object-cover"
//               />
//               <div className="p-2 text-center">
//                 <h3 className="font-semibold">{city.name}</h3>
//                 <p className="text-gray-500 text-sm">{city.count} Properties</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Commercial Properties */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">
//           Choose from a wide variety of Commercial Properties
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           <div className="border p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
//             <h3 className="font-semibold text-lg">Buy for Commercial Use</h3>
//             <p className="text-gray-500 mt-2">
//               Explore offices, shops, and spaces for purchase.
//             </p>
//           </div>
//           <div className="border p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
//             <h3 className="font-semibold text-lg">Lease for Commercial Use</h3>
//             <p className="text-gray-500 mt-2">
//               Find commercial spaces available for rent/lease.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Properties Grid */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">Available Properties</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filtered.length > 0 ? (
//             filtered.map((p) => <PropertyCard key={p.id} p={p} />)
//           ) : (
//             <p>No properties match your search.</p>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }
// src/pages/TenantPage.jsx
// src/pages/TenantPage.jsx
import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PropertyCard from "../components/PropertyCard";
import sampleDataRaw from "../data/sampleProperties";
import { Context } from "../main";

export default function TenantPage({
  properties: initialProperties = [],
  setProperties: setParentProperties,
}) {
  const navigate = useNavigate();
  const { user, setUser } = useContext(Context);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({
    type: "All",
    price: "All",
  });

  const [isLandlordMode, setIsLandlordMode] = useState(false);
  const [properties, setProperties] = useState(initialProperties || []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsLandlordMode(user?.role === "landlord");
  }, [user]);

  useEffect(() => {
    const sampleNormalized = (sampleDataRaw || []).map((s) => ({
      ...s,
      id: s.id
        ? `sample-${s.id}`
        : `sample-${Math.random().toString(36).slice(2, 9)}`,

      images: s.images?.length
        ? s.images.map((img) =>
            img.startsWith("http")
              ? img
              : img.startsWith("/")
              ? img
              : `/${img}`
          )
        : ["/sample/placeholder.jpg"],

      _isSample: true,
    }));

    const fetchBackend = async () => {
      setLoading(true);

      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/properties"
        );

        const backend = (res.data?.properties || []).map((p) => ({
          ...p,
          id: p._id || p.id,

          images: p.images?.length
            ? p.images.map((img) =>
                img.startsWith("http")
                  ? img
                  : `http://localhost:4000/${img}`
              )
            : ["/sample/placeholder.jpg"],

          price: p.pricePerMonth ?? p.price,
        }));

        const merged = [...sampleNormalized, ...backend];

        setProperties(merged);

        if (setParentProperties) {
          setParentProperties(merged);
        }

        console.log("TENANT MERGED PROPERTIES =", merged);
      } catch (err) {
        console.error(
          "Failed to load backend properties",
          err
        );

        setProperties(sampleNormalized);

        if (setParentProperties) {
          setParentProperties(sampleNormalized);
        }
      } finally {
        setLoading(false);
      }
    };

    if (initialProperties && initialProperties.length > 0) {
      const normInitial = initialProperties.map((p) => ({
        ...p,
        id: p._id || p.id,
        images: p.images?.length
          ? p.images
          : ["/sample/placeholder.jpg"],
      }));

      setProperties([...sampleNormalized, ...normInitial]);

      if (setParentProperties) {
        setParentProperties([
          ...sampleNormalized,
          ...normInitial,
        ]);
      }
    } else {
      fetchBackend();
    }
  }, []);

  const handleToggle = async () => {
    const newRole = isLandlordMode
      ? "tenant"
      : "landlord";

    setIsLandlordMode((s) => !s);

    try {
      const res = await axios.patch(
        "http://localhost:4000/api/v1/user/role",
        { role: newRole },
        { withCredentials: true }
      );

      if (res.data?.user && setUser) {
        setUser(res.data.user);
      }

      navigate(
        newRole === "landlord"
          ? "/landlord"
          : "/tenant"
      );
    } catch (err) {
      console.error("Role switch failed", err);

      navigate(
        newRole === "landlord"
          ? "/landlord"
          : "/tenant"
      );
    }
  };

  const filtered = properties.filter((p) => {
    const loc = (
      p.location ||
      p.address ||
      p.title ||
      ""
    ).toLowerCase();

    const matchesSearch = loc.includes(
      search.toLowerCase()
    );

    const matchesType =
      filter.type === "All" ||
      (p.propertyType || p.type) === filter.type;

    const priceNum = Number(
      String(
        p.price ||
          p.pricePerMonth ||
          0
      ).replace(/,/g, "")
    );

    const matchesPrice =
      filter.price === "All" ||
      (filter.price === "Low" &&
        priceNum < 20000) ||
      (filter.price === "Mid" &&
        priceNum >= 20000 &&
        priceNum <= 50000) ||
      (filter.price === "High" &&
        priceNum > 50000);

    return (
      matchesSearch &&
      matchesType &&
      matchesPrice
    );
  });

  return (
    <div className="space-y-10 p-6 min-h-screen bg-gray-50">

      {/* Header */}
      <section className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Explore Real Estate
          </h1>

          <p className="text-gray-500 mt-2">
            Find your next rental or purchase property
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* My Bookings Button */}
          <button
            onClick={() => navigate("/my-bookings")}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            My Bookings
          </button>

          {/* Toggle */}
          <div className="flex items-center gap-3">

            <span
              className={`text-sm ${
                !isLandlordMode
                  ? "text-red-500"
                  : "text-gray-500"
              }`}
            >
              Tenant
            </span>

            <div
              onClick={handleToggle}
              className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer ${
                isLandlordMode
                  ? "bg-red-500"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                  isLandlordMode
                    ? "translate-x-7"
                    : "translate-x-0"
                }`}
              />
            </div>

            <span
              className={`text-sm ${
                isLandlordMode
                  ? "text-red-500"
                  : "text-gray-500"
              }`}
            >
              Landlord
            </span>

          </div>
        </div>
      </section>

      {/* Search / Filters */}
      <section className="flex gap-4 flex-col sm:flex-row">

        <input
          className="border p-2 rounded flex-1"
          placeholder="Search by location, title..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="border p-2 rounded"
          value={filter.type}
          onChange={(e) =>
            setFilter((f) => ({
              ...f,
              type: e.target.value,
            }))
          }
        >
          <option>All</option>
          <option>apartment</option>
          <option>house</option>
          <option>studio</option>
          <option>villa</option>
          <option>pg</option>
        </select>

        <select
          className="border p-2 rounded"
          value={filter.price}
          onChange={(e) =>
            setFilter((f) => ({
              ...f,
              price: e.target.value,
            }))
          }
        >
          <option>All</option>
          <option>Low</option>
          <option>Mid</option>
          <option>High</option>
        </select>
      </section>

      {/* Properties */}
      <section>

        <h2 className="text-2xl font-bold mb-4">
          Available Properties
        </h2>

        {loading ? (
          <div className="text-center py-10">
            Loading properties...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filtered.length ? (
              filtered.map((p) => (
                <PropertyCard
                  key={p._id || p.id}
                  p={p}
                  currentUser={user}
                />
              ))
            ) : (
              <p className="text-gray-500">
                No properties match your search.
              </p>
            )}

          </div>
        )}
      </section>
    </div>
  );
}