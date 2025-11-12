import React, { useState } from "react";
import sampleData from "../data/sampleProperties";
import PropertyCard from "../components/PropertyCard";
import { useNavigate } from "react-router-dom";

export default function TenantPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ type: "All", price: "All" });
  const [isLandlordMode, setIsLandlordMode] = useState(false);
  const navigate = useNavigate();

  const filtered = sampleData.filter((p) => {
    const matchesSearch = p.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = filter.type === "All" || p.type === filter.type;
    const matchesPrice =
      filter.price === "All" ||
      (filter.price === "Low" && p.price < 20000) ||
      (filter.price === "Mid" && p.price >= 20000 && p.price <= 50000) ||
      (filter.price === "High" && p.price > 50000);

    return matchesSearch && matchesType && matchesPrice;
  });

  const popularCities = [
    { name: "Delhi / NCR", image: "/images/delhi.jpg", count: "236,000+" },
    { name: "Mumbai", image: "/images/mumbai.jpg", count: "64,000+" },
    { name: "Bangalore", image: "/images/banglore.jpg", count: "64,000+" },
    { name: "Pune", image: "/images/pune.jpg", count: "66,000+" },
    { name: "Hyderabad", image: "/images/hyderabad.jpg", count: "31,000+" },
    { name: "Kolkata", image: "/images/kolkata.jpg", count: "41,000+" },
  ];

  // when toggled, navigate to landlord page
  const handleToggle = () => {
    setIsLandlordMode(!isLandlordMode);
    setTimeout(() => {
      navigate(isLandlordMode ? "/tenant" : "/landlord");
    }, 300);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Explore Real Estate in Popular Indian Cities
          </h1>
          <p className="text-gray-500 mt-2">
            Find your next rental or purchase property
          </p>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${!isLandlordMode ? "text-red-500" : "text-gray-500"}`}>
            Tenant
          </span>

          <div
            onClick={handleToggle}
            className={`w-14 h-7 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition-all duration-300 ${
              isLandlordMode ? "bg-red-500" : "bg-gray-300"
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                isLandlordMode ? "translate-x-7" : "translate-x-0"
              }`}
            ></div>
          </div>

          <span className={`text-sm font-medium ${isLandlordMode ? "text-red-500" : "text-gray-500"}`}>
            Landlord
          </span>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by location"
          className="border rounded p-2 flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border rounded p-2"
          value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
        >
          <option>All</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Studio</option>
        </select>
        <select
          className="border rounded p-2"
          value={filter.price}
          onChange={(e) => setFilter({ ...filter, price: e.target.value })}
        >
          <option>All</option>
          <option>Low</option>
          <option>Mid</option>
          <option>High</option>
        </select>
      </section>

      {/* Popular Cities */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Popular Cities</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularCities.map((city, idx) => (
            <div
              key={idx}
              onClick={() => setSearch(city.name)}
              className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-32 object-cover"
              />
              <div className="p-2 text-center">
                <h3 className="font-semibold">{city.name}</h3>
                <p className="text-gray-500 text-sm">{city.count} Properties</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial Properties */}
      <section>
        <h2 className="text-2xl font-bold mb-4">
          Choose from a wide variety of Commercial Properties
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
            <h3 className="font-semibold text-lg">Buy for Commercial Use</h3>
            <p className="text-gray-500 mt-2">
              Explore offices, shops, and spaces for purchase.
            </p>
          </div>
          <div className="border p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
            <h3 className="font-semibold text-lg">Lease for Commercial Use</h3>
            <p className="text-gray-500 mt-2">
              Find commercial spaces available for rent/lease.
            </p>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Available Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length > 0 ? (
            filtered.map((p) => <PropertyCard key={p.id} p={p} />)
          ) : (
            <p>No properties match your search.</p>
          )}
        </div>
      </section>
    </div>
  );
}
