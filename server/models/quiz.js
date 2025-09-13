import mongoose from "mongoose";

const QuizzSchema = new mongoose.Schema(
  {
    quiztitle: { type: String, required: true }, // use quiztitle (not title)
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["Easy", "Medium", "Hard"],
    },
    questions: [
      {
        text: { type: String, required: true },
        options: { type: [String], required: true }, // must always be array of strings
        correctAnswer: { type: Number, required: true }, // index of correct option
        marks: { type: Number, required: true },
        image: { type: String },
        timeLimit: { type: Number, required: true, default: 60 },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    isActive: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Quiz = mongoose.model("Quiz", QuizzSchema);
export default Quiz;
