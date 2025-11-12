import axios from "axios";

// ==========================
// 🌐 Base API Setup
// ==========================
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  headers: { "Content-Type": "application/json" },
});

// 🔐 Attach JWT token if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ==========================
// 📅 Appointment APIs
// ==========================

// ✅ Book new appointment
export const bookAppointment = async (appointmentData) => {
  const { data } = await API.post("/appointments/book", appointmentData);
  return data;
};

// ✅ Get all appointments for a user
export const getUserAppointments = async (userId) => {
  const { data } = await API.get(`/appointments/user/${userId}`);
  return data;
};

// ✅ Cancel appointment
export const cancelAppointment = async (id) => {
  const { data } = await API.delete(`/appointments/${id}`);
  return data;
};

// ==========================
// 🏠 Property APIs
// ==========================

// Get all properties
export const getAllProperties = async () => {
  const { data } = await API.get("/properties");
  return data;
};

// Get single property by ID
export const getPropertyById = async (id) => {
  const { data } = await API.get(`/properties/${id}`);
  return data;
};

// ==========================
// 👤 Auth APIs
// ==========================

// Register user
export const registerUser = async (formData) => {
  const { data } = await API.post("/auth/register", formData);
  return data;
};

// Login user
export const loginUser = async (formData) => {
  const { data } = await API.post("/auth/login", formData);
  return data;
};
