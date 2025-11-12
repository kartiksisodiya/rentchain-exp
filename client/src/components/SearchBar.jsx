import React, { useState } from 'react'

export default function SearchBar({ onSearch }){
  const [q, setQ] = useState('')
  return (
    <div className="bg-gray-100 rounded-lg p-3 flex gap-2 items-center">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search for properties" className="flex-1 bg-transparent outline-none" />
      <button onClick={() => onSearch && onSearch(q)} className="px-4 py-2 bg-red-500 text-white rounded-md">Search</button>
    </div>
  )
}
