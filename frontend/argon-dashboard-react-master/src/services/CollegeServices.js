import api from "./api";
import { quizApi } from "./api";

export const Department = async (data) => {
   try {
    const response = await api.post("/CRUDDepartment/", data);
    return response.data;
  } catch (error) {
    console.error("Error adding college:", error.response?.data || error.message);
    throw error;
  }
};
export const CrudStudent=async(data)=>{
  try {
    const response = await api.post("/CRUDStudent/", data);
    return response;
    
  } catch (error) {
    console.error("Error crud student:", error.response?.data || error.message);
    throw error;
  }
}
export const CrudTeacher=async(data)=>{
  try {
    const response = await api.post("/CRUDTeacher/", data);
    return response;
  } catch (error) {
    console.error("Error crud student:", error.response?.data || error.message);
    throw error;
  }
}






