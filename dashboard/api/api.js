import axios from "axios";

const dashboardTokenKey = "alpha-dashboard-token";
const hashParams = new URLSearchParams(window.location.hash.slice(1));
const handoffToken = hashParams.get("token");

if (handoffToken) {
  sessionStorage.setItem(dashboardTokenKey, handoffToken);
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3002",
  withCredentials: true,
  timeout: 15_000,
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(dashboardTokenKey);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const clearDashboardToken = () => sessionStorage.removeItem(dashboardTokenKey);

export default api;
