// export default function PropertyList({ properties, setProperties }) {
//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/properties");
//         const backendProperties = res.data.properties.map(p => ({
//           ...p,
//           images: p.images.length
//             ? p.images.map(img => `http://localhost:4000/${img}`)
//             : ["/sample/placeholder.jpg"]
//         }));
//         setProperties(backendProperties);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     if (properties.length === 0) fetchProperties();
//   }, []);
  
//   return (
//     <div className="grid grid-cols-3 gap-6">
//       {properties.map(p => (
//         <PropertyCard key={p._id} p={p} />
//       ))}
//     </div>
//   );
// }

// import React, { useEffect } from "react";
// import axios from "axios";
// import PropertyCard from "./PropertyCard";
// import sampleProperties from "../data/sampleProperties";

// export default function PropertyList({ properties, setProperties }) {
//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/properties");
//         const backendProperties = res.data.properties.map((p) => ({
//           ...p,
//           images: p.images.length
//             ? p.images.map((img) => `http://localhost:4000/${img}`)
//             : ["/sample/placeholder.jpg"],
//         }));

//         // Merge backend properties with sample data, avoid duplicates
//         const merged = [...backendProperties];
//         sampleProperties.forEach((sample) => {
//           if (!merged.some((p) => p._id === sample._id)) {
//             merged.push(sample);
//           }
//         });

//         setProperties(merged);
//       } catch (err) {
//         console.error(err);
//         // fallback to sample data if backend fails
//         setProperties(sampleProperties);
//       }
//     };

//     // Only fetch if properties is empty
//     if (!properties || properties.length === 0) fetchProperties();
//   }, [properties, setProperties]);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//       {properties.map((p) => (
//         <PropertyCard key={p._id || p.id} p={p} />
//       ))}
//     </div>
//   );
// }
// import React, { useEffect } from "react";
// import axios from "axios";
// import PropertyCard from "./PropertyCard";
// import sampleProperties from "../data/sampleProperties";

// export default function PropertyList({ properties, setProperties }) {
//   useEffect(() => {
//     const fetchProperties = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/properties");

//         const backendProperties = res.data.properties.map((p) => ({
//           ...p,
//           id: p._id,
//           images: p.images && p.images.length
//             ? p.images.map((img) => `http://localhost:4000/${img}`)
//             : ["/sample/placeholder.jpg"],
//         }));

//         const merged = [...backendProperties];

//         sampleProperties.forEach((sample) => {
//           const sampleId = sample.id || `sample-${Math.random().toString(36).substr(2, 9)}`;
//           if (!merged.some((p) => p.id === sampleId)) merged.push({ ...sample, id: sampleId });
//         });

//         setProperties(merged);
//       } catch (err) {
//         console.error(err);
//         const sampleWithIds = sampleProperties.map((s) => ({ ...s, id: s.id || `sample-${Math.random().toString(36).substr(2, 9)}` }));
//         setProperties(sampleWithIds);
//       }
//     };

//     if (!properties || properties.length === 0) fetchProperties();
//   }, [properties, setProperties]);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//       {properties.map((p) => <PropertyCard key={p.id} p={p} />)}
//     </div>
//   );
// }import React, { useEffect } from "react";
// PropertyList.jsx

import React, { useEffect } from "react";
import axios from "axios";
import PropertyCard from "./PropertyCard";
import sampleData from "../data/sampleProperties.js";

export default function PropertyList({ properties, setProperties }) {
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/properties",
          {
            withCredentials: true,
          }
        );

        const backendProperties = res.data.properties.map((p) => ({
          id: p._id?.toString(),

          title: p.title || "",
          description: p.description || "",

          // normalize pricing
          pricePerMonth: p.pricePerMonth || 0,

          location: p.location || "",
          address: p.address || "",

          propertyType: p.propertyType || "apartment",
          listingType: p.listingType || "rent",

          bedrooms: p.bedrooms || 1,
          bathrooms: p.bathrooms || 1,

          area: p.area || 0,

          landlord: p.landlord || null,
          status: p.status || "approved",

          isSample: false,

          images:
            p.images && p.images.length > 0
              ? p.images.map((img) =>
                  img.startsWith("http")
                    ? img
                    : `http://localhost:4000/${img}`
                )
              : ["/sample/placeholder.jpg"],
        }));

        const sampleWithFlag = sampleData.map((s) => ({
          ...s,
          id: s.id?.toString(),
          isSample: true,
        }));

        setProperties([
          ...backendProperties,
          ...sampleWithFlag,
        ]);
      } catch (err) {
        console.error("FETCH PROPERTY ERROR:", err);

        const sampleWithFlag = sampleData.map((s) => ({
          ...s,
          id: s.id?.toString(),
          isSample: true,
        }));

        setProperties(sampleWithFlag);
      }
    };

    fetchProperties();
  }, [setProperties]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties?.map((p) => (
        <PropertyCard key={p.id} p={p} />
      ))}
    </div>
  );
}