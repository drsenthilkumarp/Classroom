// File: routes/Quiz.js
import express from "express";
import { createQuiz } from "../controllers/quizz/Quiz.js";
import { fetchAllquiz } from "../controllers/quizz/fetchAllquiz.js";
import { fetchClassquiz } from "../controllers/quizz/fetchClassquiz.js";

const QuizzRoutes = express.Router();

QuizzRoutes.post("/createquizz", createQuiz);
QuizzRoutes.get("/fetchallquiz", fetchAllquiz);
QuizzRoutes.post("/fetchclassquiz", fetchClassquiz);


export default QuizzRoutes;
