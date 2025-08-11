import api, { quizApi } from "./api";
export const CreateQuizSection = () => { }
export const CreateQuesSection = () => { }
export const CreateClassApi = async (data) => {
    try {
        const response = await api.post("/AddClass", data);
        return response.data;
    } catch (error) {
        console.error("Error creating class:", error.response?.data || error.message);
        throw error;
    }
}
export const ViewClassApi = async (data) => {
    try {
        const response = await api.post("/ViewClasses", data);
        return response.data;
    } catch (error) {
        console.error("Error view class:", error.response?.data || error.message);
        throw error;
    }
}
export const DeleteClassApi = async (data) => {
    try {
        const response = await api.post("/DeleteClass/" + data);
        return response.data;
    } catch (error) {
        console.error("Error in deleting class:", error.response?.data || error.message);
        throw error;
    }
}
export const DeleteMemberInClassApi = async (ClassName, Id) => {
    try {
        const response = await api.post(`/DeleteMemberInClass/${ClassName}/${Id}`);
        return response.data;
    } catch (error) {
        console.error("Error in deleting class:", error.response?.data || error.message);
        throw error;
    }
}


export const QuizCreation = async (data) => {
  try {
    const response = await quizApi.post("/quizzes", {
      procId: 1,
      ...data,
    });
    return response;
  } catch (error) {
    console.error("Error creating quiz:", error.response?.data || error.message);
    throw error;
  }
};
export const getAllQuizzes = async () => {
  try {
    const response = await quizApi.post("/quizzes", {
      procId: 5,
    });
    return response.data.quizzes;
  } catch (error) {
    console.error("Error getting all fetching quizzes:", error.response?.data || error.message);
    throw error;
  }
};
export const reschduleQuiz = async (data) => {
  try {
    const response = await quizApi.post("/quizzes", {
      procId: 2,
      ...data,
    });
    return response.data;
  } catch (error) {
    console.error("Error rescheduling quiz:", error.response?.data || error.message);
    throw error;
  }
};
export const deleteQuiz = async (quizId) => {
  try {
    const response = await quizApi.post("/quizzes", {
      procId: 4,
      quizId: quizId,
    });
    return response.data.message; // or response.data.success if you return that
  } catch (error) {
    console.error("Error deleting quiz:", error.response?.data || error.message);
    throw error;
  }
};
export const getQuizDetails = async (quizId) => {
  try {
    const response = await quizApi.post("/quizzes", {
      procId: 3,
      ...quizId,
    });
    return response;
  } catch (error) {
    console.error("Error creating quiz:", error.response?.data || error.message);
    throw error;
  }
};

