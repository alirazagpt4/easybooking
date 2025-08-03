import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5000", // optional, add if needed
});

// ✅ Attach token dynamically before every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});