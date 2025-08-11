import express from "express";
import quizController from "../controllers/quizController.js";

const router = express.Router(); 


router.post("/", quizController.handleQuizRequest);

export default router;
