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
import React, { useEffect } from "react";
import axios from "axios";
import PropertyCard from "./PropertyCard";
import sampleProperties from "../data/sampleProperties";

export default function PropertyList({ properties, setProperties }) {
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/properties");

        // Map backend properties and ensure each has 'id' for consistency
        const backendProperties = res.data.properties.map((p) => ({
          ...p,
          id: p._id, // unify id field
          images: p.images && p.images.length
            ? p.images.map((img) => `http://localhost:4000/${img}`)
            : ["/sample/placeholder.jpg"],
        }));

        // Merge backend properties with sample data, avoid duplicates by id
        const merged = [...backendProperties];

        sampleProperties.forEach((sample) => {
          // Give sample a proper id if not present
          const sampleId = sample.id || `sample-${Math.random().toString(36).substr(2, 9)}`;
          if (!merged.some((p) => p.id === sampleId)) {
            merged.push({ ...sample, id: sampleId });
          }
        });

        setProperties(merged);
      } catch (err) {
        console.error(err);
        // fallback: ensure sample data has unique ids
        const sampleWithIds = sampleProperties.map((s) => ({
          ...s,
          id: s.id || `sample-${Math.random().toString(36).substr(2, 9)}`,
        }));
        setProperties(sampleWithIds);
      }
    };

    if (!properties || properties.length === 0) fetchProperties();
  }, [properties, setProperties]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((p) => (
        <PropertyCard key={p.id} p={p} />
      ))}
    </div>
  );
}
