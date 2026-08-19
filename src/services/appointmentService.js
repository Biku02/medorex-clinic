import appointments from "../data/appointments.json";

export const getAppointments = async () => new Promise((resolve) => setTimeout(() => resolve(appointments), 250));

export const bookAppointment = async (payload) => {
  // Future: return (await apiClient.post("/appointments", payload)).data;
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          id: `APT-${Math.floor(5000 + Math.random() * 999)}`,
          status: "Upcoming",
          ...payload,
        }),
      400
    )
  );
};
