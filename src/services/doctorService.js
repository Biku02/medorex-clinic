import apiClient, { withId, withIds } from "./apiClient";

// Fetches a large page since the frontend's Consultation page filters
// client-side over the full doctor list (unchanged from before).
export const getDoctors = async () => {
  const res = await apiClient.get("/doctors", { params: { limit: 50 } });
  return withIds(res.data.data);
};

export const getDoctorById = async (id) => {
  const res = await apiClient.get(`/doctors/${id}`);
  return withId(res.data.data);
};

export const getSpecializations = async () => {
  return (await apiClient.get("/doctors/meta/specializations")).data.data;
};