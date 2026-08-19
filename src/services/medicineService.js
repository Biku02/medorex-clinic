import apiClient, { withId, withIds } from "./apiClient";

// Fetches a large page since the frontend's Medicines page filters/sorts/
// paginates client-side over the full catalog (unchanged from before).
export const getMedicines = async () => {
  const res = await apiClient.get("/medicines", { params: { limit: 100 } });
  return withIds(res.data.data);
};

export const getMedicineById = async (id) => {
  const res = await apiClient.get(`/medicines/${id}`);
  return withId(res.data.data);
};

export const getCategories = async () => {
  return (await apiClient.get("/categories")).data.data;
};

export const getRelatedMedicines = async (medicine) => {
  const res = await apiClient.get(`/medicines/${medicine.id}/related`);
  return withIds(res.data.data);
};