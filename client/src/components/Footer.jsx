import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white mt-12 border-t">
      <div className="container mx-auto px-4 py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} RentChain — Made with ❤️</div>
    </footer>
  )
}
