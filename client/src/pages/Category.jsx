// // import React from 'react'
// // import { useParams } from 'react-router-dom'
// // import sampleData from "../data/sampleProperties";
// // import PropertyCard from '../components/PropertyCard'

// // export default function Category(){
// //   const { loc } = useParams()
// //   const filtered = sampleData.filter(p => p.location.toLowerCase() === (loc || 'los angeles').toLowerCase())

// //   return (
// //     <div>
// //       <h1 className="text-2xl font-bold mb-4">Properties in {loc || 'Los Angeles'}</h1>
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {filtered.map(p => <PropertyCard key={p.id} p={p} />)}
// //       </div>
// //     </div>
// //   )
// // }
// import React from 'react'
// import { useParams } from 'react-router-dom'
// import sampleData from "../data/sampleProperties";
// import PropertyCard from '../components/PropertyCard'

// export default function Category(){
//   const { loc } = useParams()
//   const filtered = sampleData.filter(p => p.location.toLowerCase() === (loc || 'los angeles').toLowerCase())

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Properties in {loc || 'Los Angeles'}</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filtered.map(p => <PropertyCard key={p.id} p={p} />)}
//       </div>
//     </div>
//   )
// }
import React from 'react'
import { useParams } from 'react-router-dom'
import sampleData from "../data/sampleProperties"
import PropertyCard from '../components/PropertyCard'

export default function Category() {
  const { loc } = useParams()
  const locationName = loc ? loc.replace(/-/g, ' ') : 'Los Angeles'

  // Filter properties by location (case-insensitive)
  const filtered = sampleData.filter(
    (p) => (p.location || '').toLowerCase() === locationName.toLowerCase()
  )

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-4">Properties in {locationName}</h1>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No properties found in {locationName}.</p>
      )}
    </div>
  )
}
