import api from "./api";

export const registerUser = async (userData) => {
  try {
    const response = await api.post("/AddUsers", userData);
    return response;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
}
export const loginUser = async (credentials) => {
  try {
    const response = await api.post("/UserLogin", credentials);
    return response;
  } catch (error) {
    console.error("Error logging in user:", error);
    throw error;
  }
}