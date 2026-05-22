// import React, { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { Menu, X } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Categories", path: "/category/city" },
//     { name: "Submit Property", path: "/submit" },
//     { name: "FAQs", path: "/#faqs" },
//   ];

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="container mx-auto flex justify-between items-center px-4 py-4">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="text-2xl font-bold text-red-500 tracking-tight"
//         >
//           Realtor<span className="text-gray-800">X</span>
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center gap-6">
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               className={({ isActive }) =>
//                 `text-gray-700 hover:text-red-500 transition ${
//                   isActive ? "font-semibold text-red-500" : ""
//                 }`
//               }
//             >
//               {link.name}
//             </NavLink>
//           ))}
//           <Link
//             to="/submit"
//             className="ml-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
//           >
//             List Property
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-lg">
//           <ul className="flex flex-col p-4 gap-3">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 className="text-gray-700 hover:text-red-500 transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </NavLink>
//             ))}
//             <Link
//               to="/submit"
//               className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-center"
//               onClick={() => setIsOpen(false)}
//             >
//               List Property
//             </Link>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// };
import React, { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Context } from "../main";
import ProfileDropdown from "./ProfileDropdown";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useContext(Context);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/category" },
    { name: "About", path: "/about" },
    { name: "FAQs", path: "/faq" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-red-500 tracking-tight"
        >
          BlockBricks<span className="text-gray-800"></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-gray-700 hover:text-red-500 transition ${
                  isActive ? "font-semibold text-red-500" : ""
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Conditional Login/Profile */}
          {isAuthenticated ? (
            <ProfileDropdown />
          ) : (
            <Link
              to="/auth"
              className="ml-4 text-gray-700 hover:text-red-500 font-medium transition"
            >
              Login
            </Link>
          )}

          {/* List Property Button */}
          <Link
            to="/submit"
            className="ml-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            List Property
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-red-500 transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}

            {/* Conditional Login/Profile (Mobile) */}
            {isAuthenticated ? (
              <ProfileDropdown />
            ) : (
              <Link
                to="/auth"
                className="text-gray-700 hover:text-red-500 transition text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}

            {/* List Property (Mobile) */}
            <Link
              to="/submit"
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-center"
              onClick={() => setIsOpen(false)}
            >
              List Property
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
