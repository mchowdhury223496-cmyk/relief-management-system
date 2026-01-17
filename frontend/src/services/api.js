import axios from "axios";

// Create an Axios instance
const API = axios.create({
  baseURL: "http://localhost:3001", // Backend URL
});

// Attach token automatically to all requests if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // stored JWT
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
