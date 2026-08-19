import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("medorex_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

// MongoDB documents come back with `_id`, but the whole frontend (links,
// cart, wishlist, etc.) was already built around a plain `id` field.
// These helpers copy `_id` into `id` so nothing else in the app needs to
// change — call them once on any data just returned from the API.
export const withId = (doc) => (doc ? { ...doc, id: doc._id } : doc);
export const withIds = (docs) => (docs || []).map(withId);

export default apiClient;