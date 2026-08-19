import apiClient from "./apiClient";

export const signup = async ({ fullName, phone, password }) => {
  return (await apiClient.post("/auth/signup", { fullName, phone, password })).data;
};

export const loginWithPhone = async ({ phone, password }) => {
  return (await apiClient.post("/auth/login", { phone, password })).data;
};

export const resetPassword = async ({ phone, newPassword }) => {
  return (await apiClient.post("/auth/reset-password", { phone, newPassword })).data;
};

export const getMe = async () => {
  return (await apiClient.get("/auth/me")).data;
};