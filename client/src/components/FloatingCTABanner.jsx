import React from 'react'
import { Link } from 'react-router-dom'

export default function FloatingCTABanner(){
  return (
    <div className="fixed left-0 right-0 bottom-0 z-50">
      <div className="max-w-5xl mx-auto rounded-t-xl cta-ribbon p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-semibold text-lg">Want to earn from your property.</div>
          <div className="text-sm opacity-90">Rent your property on rentchain and earn out of it.</div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/submit" className="bg-white text-black px-5 py-2 rounded-full font-medium shadow">List Property</Link>
          <div className="bg-white p-2 rounded shadow text-sm"></div>
        </div>
      </div>
    </div>
  )
}
