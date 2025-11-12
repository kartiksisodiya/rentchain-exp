import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";
import { ChevronDown } from "lucide-react";

const ProfileDropdown = () => {
  const { user, setUser, setIsAuthenticated } = useContext(Context);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:4000/api/v1/user/logout", {
        withCredentials: true,
      });
      toast.success("Logged out successfully!");
      setIsAuthenticated(false);
      setUser(null);
      navigate("/auth");
    } catch {
      toast.error("Logout failed");
    }
  };

  // Generate fallback initials if no profile image
  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 text-gray-800 font-medium hover:text-red-500"
        onClick={() => setOpen(!open)}
      >
        {/* Avatar */}
        {user?.avatar ? (
          <img
            src={user.avatar}
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover border"
          />
        ) : (
          <div className="w-8 h-8 flex items-center justify-center bg-red-500 text-white font-semibold rounded-full">
            {initials}
          </div>
        )}
        <span>{user?.name?.split(" ")[0] || "User"}</span>
        <ChevronDown size={18} />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
          <Link
            to={user?.role === "landlord" ? "/landlord" : "/tenant"}
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={() => setOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={() => setOpen(false)}
          >
            My Profile
          </Link>
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
