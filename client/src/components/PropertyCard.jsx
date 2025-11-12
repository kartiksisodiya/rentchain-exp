// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function PropertyCard({ p = {} }) {
//   // Defensive fallback for missing data
//   const placeholder = '/sample/placeholder.jpg'

//   // Use optional chaining + fallback
//   const img = p?.images?.length > 0 ? p.images[0] : placeholder

//   return (
//     <Link 
//       to={`/property/${p.id || p._id || '1'}`} 
//       className="block bg-white rounded-xl shadow-soft-card overflow-hidden hover:shadow-xl transition-shadow"
//     >
//       <div className="h-48 overflow-hidden rounded-t-xl">
//         <img src={img} alt={p?.title || "Property"} className="w-full h-full object-cover" />
//       </div>
//       <div className="p-4">
//         <div className="flex items-start justify-between gap-3">
//           <h3 className="text-lg font-semibold">{p?.title || 'Luxury Loft'}</h3>
//           {p?.listingType === 'rent' && <div className="pill">For Rent</div>}
//           {p?.listingType === 'sale' && <div className="pill bg-red-50 text-red-600">For Sale</div>}
//         </div>
//         <p className="text-sm text-gray-500 mt-1">{p?.address || p?.location || 'Los Angeles, CA'}</p>
//         <div className="mt-3 flex items-center justify-between">
//           <div className="text-xl font-bold text-red-500">{p?.price ? `₹ ${p.price}` : 'Contact'}</div>
//           <div className="text-sm text-gray-500">{p?.bedrooms || 2} bd • {p?.bathrooms || 2} ba</div>
//         </div>
//       </div>
//     </Link>
//   )
// }
import React from 'react'
import { Link } from 'react-router-dom'

export default function PropertyCard({ p = {} }) {
  const placeholder = '/sample/placeholder.jpg'
  const img = p?.images?.length > 0 ? p.images[0] : placeholder

  return (
    <Link 
      to={`/property/${p.id || p._id || '1'}`} 
      className="block bg-white rounded-xl shadow-soft-card overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image */}
      <div className="h-48 overflow-hidden rounded-t-xl">
        <img 
          src={img} 
          alt={p?.title || "Property"} 
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{p?.title || 'Luxury Loft'}</h3>
          {p?.listingType === 'rent' && <div className="pill bg-blue-50 text-blue-600">For Rent</div>}
          {p?.listingType === 'sale' && <div className="pill bg-red-50 text-red-600">For Sale</div>}
        </div>

        <p className="text-sm text-gray-500 mt-1">{p?.address || p?.location || 'Los Angeles, CA'}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xl font-bold text-red-500">{p?.price ? `₹ ${p.price}` : 'Contact'}</div>
          <div className="text-sm text-gray-500">{p?.bedrooms || 2} bd • {p?.bathrooms || 2} ba</div>
        </div>
      </div>
    </Link>
  )
}
