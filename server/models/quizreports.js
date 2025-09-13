import mongoose from "mongoose";

const QuizReportSchema = new mongoose.Schema({
    quizId: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    startedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    users: [
        {
            studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Students", required: true },
            answers: [
                {
                    questionId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Just store the ID
                    selectedOption: { type: Number, required: true },
                    isCorrect: { type: Boolean, required: true },
                    timeTaken: { type: Number, required: true }, // in seconds
                    marksObtained: { type: Number, required: true },
                }
            ],
            totalMarksObtained: { type: Number, required: true, default: 0 },
            totalTimeTaken: { type: Number, required: true, default: 0 }, // in seconds
        }
    ],
}, { timestamps: true });

const QuizReport = mongoose.model("QuizReport", QuizReportSchema);
export default QuizReport;