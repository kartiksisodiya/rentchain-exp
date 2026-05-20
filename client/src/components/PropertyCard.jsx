import React from "react";
import { Link } from "react-router-dom";

/**
 * PropertyCard
 * - p: property object (sample or backend)
 * - currentUser: optional, used to show "Your property" badge
 */
export default function PropertyCard({ p = {}, currentUser = {} }) {
  const placeholder = "/sample/placeholder.jpg";
  // Prefer backend _id, else use id (which for sample will be 'sample-<n>')
  const id = p._id || p.id || p._uid || "unknown-id";

  const img = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : placeholder;

  const isOwner =
    currentUser &&
    (String(currentUser._id) === String(p.owner?._id || p.owner || p.ownerId) ||
      String(currentUser._id) === String(p.ownerId));

  return (
    <Link
      to={`/property/${id}`}
      className="block bg-white rounded-xl overflow-hidden shadow-soft-card hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image */}
      <div className="h-48 overflow-hidden rounded-t-xl">
        <img
          src={img}
          alt={p?.title || "Property"}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = placeholder;
          }}
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{p?.title || "Property"}</h3>

          {p?.listingType === "rent" && (
            <div className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-600">For Rent</div>
          )}
          {p?.listingType === "sale" && (
            <div className="text-xs px-2 py-1 rounded bg-red-50 text-red-600">For Sale</div>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-1">
          {p?.address || p?.location || "Unknown location"}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xl font-bold text-red-500">
            {p?.price ? `₹ ${p.price}` : "Contact"}
          </div>
          <div className="text-sm text-gray-500">
            {p?.bedrooms ?? 2} bd • {p?.bathrooms ?? 2} ba
          </div>
        </div>

        {isOwner && (
          <div className="mt-3">
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">Your property</span>
          </div>
        )}
      </div>
    </Link>
  );
}
