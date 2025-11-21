import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:4000",
  withCredentials: true,
});

// ✅ Fetch all properties (tenant view)
export const fetchAllProperties = async () => {
  const { data } = await API.get("/api/v1/properties");
  return data.properties;
};

// ✅ Fetch landlord’s own properties
export const fetchMyProperties = async () => {
  const { data } = await API.get("/api/v1/properties/my");
  return data.properties;
};

// ✅ Add new property
export const addProperty = async (formData) => {
  const { data } = await API.post("/api/v1/properties", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.property;
};

// ✅ Delete property
export const deleteProperty = async (id) => {
  await API.delete(`/api/v1/properties/${id}`);
};
