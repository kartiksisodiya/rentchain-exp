import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          {/* 👇 Logo from public/images/ */}
          <img 
            src="/images/BlockBricks-logo.png"  // place BlockBricks-logo.png inside public/images/
            alt="BlockBricks Logo" 
            className="w-10 h-10 object-contain rounded-lg" 
          />

          <div>
            <div className="font-bold text-lg">BlockBricks</div>
            <div className="text-xs text-gray-400 -mt-1"></div>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link className="text-gray-600 hover:text-gray-900" to="/">Home</Link>
          <Link className="text-gray-600 hover:text-gray-900" to="/category/Los%20Angeles">Category</Link>
          <Link to="/about" className="hover:text-red-500">About</Link>

          <Link to="/submit" className="px-4 py-2 bg-black text-white rounded-md">Post a property</Link>
        </nav>
      </div>
    </header>
  )
}
