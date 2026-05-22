import React from "react";

import { useParams } from "react-router-dom";

import sampleData from "../data/sampleProperties";

import PropertyCard from "../components/PropertyCard";

export default function Category() {

  const { loc } =
    useParams();

  // Format location name
  const locationName =
    loc
      ? loc.replace(
          /-/g,
          " "
        )
      : "Los Angeles";

  // Filter properties
  const filtered =
    sampleData.filter(
      (p) =>
        (
          p.location || ""
        )
          .toLowerCase()
          .trim() ===
        locationName
          .toLowerCase()
          .trim()
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-4xl font-bold text-gray-900">
          Properties in{" "}
          <span className="text-red-500 capitalize">
            {locationName}
          </span>
        </h1>

        <p className="text-gray-500 mt-2">
          Explore available rental properties in this location.
        </p>

      </div>

      {/* PROPERTY GRID */}
      {filtered.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {filtered.map(
            (p) => (

              <PropertyCard
                key={
                  p.id
                }
                p={p}
              />
            )
          )}

        </div>

      ) : (

        <div className="bg-white border rounded-2xl shadow-sm p-10 text-center">

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            No Properties Found
          </h2>

          <p className="text-gray-500">
            There are currently no listings available in{" "}
            <span className="font-semibold capitalize">
              {locationName}
            </span>.
          </p>

        </div>

      )}

    </div>
  );
}