import Quiz from "../models/Quiz.js";

const createQuiz = async (payload) => {
  const {
    collegeId,
    userId,
    departmentId,
    classId,
    questions,
    scheduledFor  
  } = payload;

  if (!collegeId || !userId || !departmentId || !classId || !Array.isArray(questions) || questions.length === 0) {
    throw new Error("Missing or invalid required fields");
  }

  const formattedQuestions = questions.map((q, index) => {
    if (!q.options || q.options.length !== 4) {
      throw new Error(`Question ${index + 1} must have exactly 4 options.`);
    }

    return {
      questionText: q.questionText,
      options: q.options,
      correctOption: q.correctOption,
      timeLimit: q.timeLimit,
      marks: q.marks
    };
  });

  const newQuiz = new Quiz({
    collegeId,
    userId,
    departmentId,
    classId,
    questions: formattedQuestions,
    scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined
  });

  const savedQuiz = await newQuiz.save();
  return { message: "Quiz created successfully", quiz: savedQuiz };
};


const rescheduleQuiz = async (payload) => {
  const { quizId, departmentId, classId, scheduledFor } = payload;

  const updateFields = {};
  if (departmentId) updateFields.departmentId = departmentId;
  if (classId) updateFields.classId = classId;
  if (scheduledFor) updateFields.scheduledFor = new Date(scheduledFor);

  const updated = await Quiz.findByIdAndUpdate(
    quizId,
    updateFields,
    { new: true }
  );

  if (!updated) throw new Error("Quiz not found");
  return { message: "Quiz rescheduled", quiz: updated };
};


const getQuizDetails = async (payload) => {
  const { quizId } = payload;

  const quiz = await Quiz.findById(quizId);
  if (!quiz) throw new Error("Quiz not found");
  return { quiz };
};

const deleteQuiz = async (payload) => {
  const { quizId } = payload;

  const deleted = await Quiz.findByIdAndDelete(quizId);
  if (!deleted) throw new Error("Quiz not found");
  return { message: "Quiz deleted successfully" };
};

const getAllQuizzes = async () => {
  const quizzes = await Quiz.find({});
  return { quizzes };
};

const handleQuizRequest = async (req, res) => {
  const { procId, ...payload } = req.body;

  try {
    let result;

    switch (procId) {
      case 1:
        result = await createQuiz(payload);
        break;
      case 2:
        result = await rescheduleQuiz(payload);
        break;
      case 3:
        result = await getQuizDetails(payload);
        break;
      case 4:
        result = await deleteQuiz(payload);
        break;
      case 5:
        result = await getAllQuizzes(); 
        break;
      default:
        return res.status(400).json({ message: "Invalid procId" });
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error("Quiz operation failed:", error);
    return res.status(500).json({ message: error.message });
  }
};

export default { handleQuizRequest };
