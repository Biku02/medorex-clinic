import orders from "../data/orders.json";

export const getOrders = async () => new Promise((resolve) => setTimeout(() => resolve(orders), 250));
export const getOrderById = async (id) =>
  new Promise((resolve) => setTimeout(() => resolve(orders.find((o) => o.id === id) || orders[0]), 200));

export const placeOrder = async (payload) => {
  // Future: return (await apiClient.post("/orders", payload)).data;
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          id: `ORD-${Math.floor(70000 + Math.random() * 9999)}`,
          date: new Date().toISOString(),
          status: "Order Confirmed",
          ...payload,
        }),
      400
    )
  );
};
