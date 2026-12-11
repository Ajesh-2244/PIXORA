
import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await api.get("/users");

  const user = response.data.find((item) => {
    return (
      item.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      item.password === password
    );
  });

  return user;
};
