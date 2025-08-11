import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true }
});

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: {
    type: [optionSchema],
    validate: {
      validator: (v) => v.length === 4,
      message: "Each question must have exactly 4 options."
    }
  },
  correctOption: { type: Number, required: true, min: 0, max: 3 },
  timeLimit: { type: Number, required: true, min: 10 },
  marks: { type: Number, required: true, min: 1 }
});

const quizSchema = new mongoose.Schema({
  collegeId: { type: String, required: true },     
  userId: { type: String, required: true },
  departmentId: { type: String, required: true },
  classId: { type: String, required: true },
  questions: { type: [questionSchema], required: true },
  scheduledFor: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Quiz", quizSchema);
