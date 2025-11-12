// import React, { useState } from 'react';

// const Login = () => {
//   const [mode, setMode] = useState('login'); // 'login' or 'register'
//   const [showPassword, setShowPassword] = useState(false);
//   const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (mode === 'register') {
//       if (form.password !== form.confirmPassword) {
//         alert('Passwords do not match!');
//         return;
//       }
//       console.log('Register:', form);
//     } else {
//       console.log('Login:', form);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8 transition-all duration-500">
//         <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
//           {mode === 'register' ? 'Create Your Account' : 'Welcome Back'}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'register' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-600">Full Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="John Doe"
//                 required
//                 className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
//               />
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium text-gray-600">Email Address</label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="example@mail.com"
//               required
//               className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-600">Password</label>
//             <div className="relative">
//               <input
//                 type={showPassword ? 'text' : 'password'}
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 required
//                 className="mt-1 w-full border rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-red-400"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
//               >
//                 {showPassword ? '🙈' : '👁️'}
//               </button>
//             </div>
//           </div>

//           {mode === 'register' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-600">Confirm Password</label>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={form.confirmPassword}
//                 onChange={handleChange}
//                 placeholder="Confirm your password"
//                 required
//                 className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
//               />
//             </div>
//           )}

//           <button
//             type="submit"
//             className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
//           >
//             {mode === 'register' ? 'Register' : 'Login'}
//           </button>
//         </form>

//         <div className="text-center mt-4">
//           <button
//             onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
//             className="text-sm text-red-500 hover:underline"
//           >
//             {mode === 'login'
//               ? "Don't have an account? Register"
//               : 'Already have an account? Login'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
