
import api from "./api";

// Create new order
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

// Get orders of a particular user
export const getOrdersByEmail = async (email) => {
  const response = await api.get("/orders", {
    params: {
      email: email,
    },
  });

  return response.data;
};
