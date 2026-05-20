import axios from "axios";

// ==========================
// 🌐 Base API Setup
// ==========================
export const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ==========================
// 📅 Appointment APIs
// ==========================

export const bookAppointment = async (appointmentData) => {
  const { data } = await API.post("/appointments/book", appointmentData);
  return data;
};

export const getUserAppointments = async (userId) => {
  const { data } = await API.get(`/appointments/user/${userId}`);
  return data;
};

export const cancelAppointment = async (id) => {
  const { data } = await API.delete(`/appointments/${id}`);
  return data;
};

// ==========================
// 🏠 Properties
// ==========================
export const addProperty = async (formData) => {
  return await API.post("/properties", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
export const getAllProperties = async () => {
  const { data } = await API.get("/properties");
  return data;
};

export const getPropertyById = async (id) => {
  const { data } = await API.get(`/properties/${id}`);
  return data;
};
