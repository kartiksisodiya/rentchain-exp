// // src/pages/LandlordMyListings.jsx
// import React, { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { Context } from "../main";
// import { toast } from "react-toastify";

// const LandlordMyListings = () => {
//   const { user } = useContext(Context);
//   const [properties, setProperties] = useState([]);

//   useEffect(() => {
//     const fetchMyProperties = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/properties/my", {
//           withCredentials: true,
//         });
//         setProperties(res.data.properties || []);
//       } catch (error) {
//         console.error("Error fetching landlord properties:", error);
//         toast.error("Failed to load your listings");
//       }
//     };

//     if (user?.role === "landlord") fetchMyProperties();
//   }, [user]);

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h2 className="text-3xl font-bold mb-6 text-center">My Property Listings</h2>
//       {properties.length === 0 ? (
//         <p className="text-center text-gray-600">No properties added yet.</p>
//       ) : (
//         <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
//           {properties.map((property) => (
//             <div key={property._id} className="border rounded-xl p-4 shadow-md">
//               <img
//                 src={
//                   property.images?.[0]
//                     ? `http://localhost:4000/${property.images[0]}`
//                     : "/sample/placeholder.jpg"
//                 }
//                 alt={property.title}
//                 className="w-full h-48 object-cover rounded-lg mb-3"
//               />
//               <h3 className="text-lg font-semibold">{property.title}</h3>
//               <p className="text-gray-600">{property.location}</p>
//               <p className="font-medium mt-2">₹{property.price}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default LandlordMyListings;
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";

const LandlordMyListings = () => {
  const { user } = useContext(Context);
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const fetchMyProperties = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/properties/my", { withCredentials: true });
        setProperties(res.data.properties || []);
      } catch (error) {
        console.error("Error fetching landlord properties:", error);
        toast.error("Failed to load your listings");
      }
    };
    if (user?.role === "landlord") fetchMyProperties();
  }, [user]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">My Property Listings</h2>
      {properties.length === 0 ? (
        <p className="text-center text-gray-600">No properties added yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {properties.map((property) => (
            <div key={property._id} className="border rounded-xl p-4 shadow-md">
              <img src={property.images?.[0] ? (property.images[0].startsWith("http") ? property.images[0] : `http://localhost:4000/${property.images[0]}`) : "/sample/placeholder.jpg"} alt={property.title} className="w-full h-48 object-cover rounded-lg mb-3" />
              <h3 className="text-lg font-semibold">{property.title}</h3>
              <p className="text-gray-600">{property.location}</p>
              <p className="font-medium mt-2">₹{property.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LandlordMyListings;
