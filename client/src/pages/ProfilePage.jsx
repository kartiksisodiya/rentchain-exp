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
import React, { useContext } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { user, setUser, setIsAuthenticated } = useContext(Context);
  const navigate = useNavigate();

  const handleRoleSwitch = async () => {
    try {
      const { data } = await axios.put(
        "http://localhost:4000/api/v1/user/switch-role",
        {},
        { withCredentials: true }
      );

      toast.success(data.message);

      // ✅ instantly update user context
      setUser(data.user);
      setIsAuthenticated(true);

      // ✅ redirect based on new role
      if (data.user.role === "landlord") navigate("/landlord");
      else navigate("/tenant");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to switch role");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-3">Profile</h2>
      <p><b>Name:</b> {user?.name}</p>
      <p><b>Email:</b> {user?.email}</p>
      <p><b>Role:</b> {user?.role}</p>

      <button
        onClick={handleRoleSwitch}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Switch to {user?.role === "tenant" ? "Landlord" : "Tenant"}
      </button>
    </div>
  );
};

export default ProfilePage;
