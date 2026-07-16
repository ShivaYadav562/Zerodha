import API from "../../utils/api";

export const signupUser = async (userData) => {
  const response = await API.post("/api/auth/signup", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/api/auth/login", userData);
  return response.data;
};