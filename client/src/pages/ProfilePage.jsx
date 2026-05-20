// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { Context } from "../main";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const ProfilePage = () => {
//   const { user, setUser } = useContext(Context);
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [role, setRole] = useState("");
//   const [avatar, setAvatar] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   // Fetch user details (secure route)
//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/api/v1/user/me", {
//           withCredentials: true,
//         });
//         const data = res.data.user;
//         setUser(data);
//         setName(data.name);
//         setEmail(data.email);
//         setPhone(data.phone || "");
//         setRole(data.role);
//         setImagePreview(
//           data.avatar ? `http://localhost:4000/${data.avatar}` : ""
//         );
//       } catch (err) {
//         toast.error("Please login first.");
//         navigate("/login");
//       }
//     };
//     fetchUser();
//   }, [navigate, setUser]);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setAvatar(file);
//       setImagePreview(URL.createObjectURL(file));
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("phone", phone);
//     if (avatar instanceof File) formData.append("avatar", avatar);

//     try {
//       const res = await axios.put(
//         "http://localhost:4000/api/v1/user/update",
//         formData,
//         {
//           withCredentials: true,
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );
//       toast.success("Profile updated successfully!");
//       setUser(res.data.user);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Failed to update profile."
//       );
//     }
//   };

//   if (!user) return null; // Avoid flicker before redirect

//   return (
//     <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-6 mt-8">
//       <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
//         My Profile
//       </h2>

//       <form onSubmit={handleUpdate} className="space-y-5">
//         <div className="flex flex-col items-center">
//           <div className="relative">
//             <img
//               src={imagePreview || "/default-avatar.png"}
//               alt="Avatar"
//               className="w-24 h-24 rounded-full object-cover border"
//             />
//             <label
//               htmlFor="avatar"
//               className="absolute bottom-0 right-0 bg-red-500 text-white text-sm px-2 py-1 rounded-full cursor-pointer hover:bg-red-600"
//             >
//               ✎
//             </label>
//             <input
//               type="file"
//               id="avatar"
//               accept="image/*"
//               className="hidden"
//               onChange={handleImageChange}
//             />
//           </div>
//         </div>

//         <div>
//           <label className="block text-gray-700 mb-1 font-medium">Full Name</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-gray-700 mb-1 font-medium">Email Address</label>
//           <input
//             type="email"
//             value={email}
//             disabled
//             className="w-full border rounded-lg px-3 py-2 bg-gray-100 text-gray-500 cursor-not-allowed"
//           />
//         </div>

//         <div>
//           <label className="block text-gray-700 mb-1 font-medium">Phone Number</label>
//           <input
//             type="text"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
//           />
//         </div>

//         <div>
//           <label className="block text-gray-700 mb-1 font-medium">Role</label>
//           <input
//             type="text"
//             value={role}
//             disabled
//             className="w-full border rounded-lg px-3 py-2 bg-gray-100 text-gray-500 cursor-not-allowed"
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
//         >
//           Save Changes
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ProfilePage;
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaHome,
  FaSignOutAlt,
  FaUpload,
  FaUserEdit,
} from "react-icons/fa";

const ProfilePage = () => {
  const { user, setUser, setIsAuthenticated } = useContext(Context);
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalProperties: 0,
    totalBookings: 0,
  });

  const [editOpen, setEditOpen] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    phone: "",
  });

  useEffect(() => {
    if (user) {
      setEditData({
        name: user.name || "",
        phone: user.phone || "",
      });

      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      if (user.role === "landlord") {
        const res = await axios.get(
          "http://localhost:4000/api/v1/user/landlord/stats",
          { withCredentials: true }
        );
        setStats({
          totalProperties: res.data.count || 0,
          totalBookings: 0,
        });
      } else {
        const res = await axios.get(
          "http://localhost:4000/api/v1/user/tenant/stats",
          { withCredentials: true }
        );
        setStats({
          totalProperties: 0,
          totalBookings: res.data.count || 0,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleRoleSwitch = async () => {
    try {
      const { data } = await axios.put(
        "http://localhost:4000/api/v1/user/switch-role",
        {},
        { withCredentials: true }
      );

      toast.success(data.message);
      setUser(data.user);

      navigate(data.user.role === "landlord" ? "/landlord" : "/tenant");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to switch role");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:4000/api/v1/user/logout", {
        withCredentials: true,
      });

      setUser(null);
      setIsAuthenticated(false);
      toast.success("Logged out successfully");
      navigate("/");
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  const handleEditSave = async () => {
    try {
      const { data } = await axios.put(
        "http://localhost:4000/api/v1/user/update-profile",
        editData,
        { withCredentials: true }
      );

      toast.success("Profile updated");
      setUser(data.user);
      setEditOpen(false);
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 relative">

        {/* Profile Header */}
        <div className="flex items-center gap-5">
          <div className="relative">
            <FaUserCircle className="text-7xl text-gray-400" />
            <button
              className="absolute bottom-0 right-0 p-1 bg-blue-600 text-white rounded-full text-xs"
              onClick={() => setEditOpen(true)}
            >
              <FaUpload />
            </button>
          </div>

          <div>
            <h2 className="text-3xl font-bold">{user?.name}</h2>
            <p className="text-gray-500">{user?.email}</p>

            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                user?.role === "landlord"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {user?.role?.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <p className="flex items-center gap-2 text-gray-700">
              <FaPhone className="text-gray-500" />
              {user?.phone || "Not added"}
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <p className="flex items-center gap-2 text-gray-700">
              <FaCalendarAlt className="text-gray-500" />
              Joined:{" "}
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "N/A"}
            </p>
          </div>

          {user.role === "landlord" && (
            <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
              <p className="flex items-center gap-2 text-gray-700">
                <FaHome className="text-gray-500" />
                Properties Posted: {stats.totalProperties}
              </p>
            </div>
          )}

          {user.role === "tenant" && (
            <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
              <p className="flex items-center gap-2 text-gray-700">
                <FaHome className="text-gray-500" />
                Appointments Booked: {stats.totalBookings}
              </p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col gap-3">

          <button
            onClick={handleRoleSwitch}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition"
          >
            Switch to {user?.role === "tenant" ? "Landlord" : "Tenant"}
          </button>

          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 flex items-center justify-center gap-2"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-sm">

            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaUserEdit />
              Edit Profile
            </h3>

            <input
              type="text"
              className="w-full p-3 border rounded mb-3"
              placeholder="Full Name"
              value={editData.name}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, name: e.target.value }))
              }
            />

            <input
              type="text"
              className="w-full p-3 border rounded mb-3"
              placeholder="Phone Number"
              value={editData.phone}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />

            <div className="flex gap-3">
              <button
                className="flex-1 bg-gray-200 py-2 rounded-lg"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </button>

              <button
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                onClick={handleEditSave}
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
