import api from "./api";

export const addCollege = async (formData) => {
   try {
    const response = await api.post("/CRUDCollege/", formData);
    return response.data;
  } catch (error) {
    console.error("Error adding college:", error.response?.data || error.message);
    throw error;
  }
};




