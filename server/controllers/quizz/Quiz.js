import Quiz from "../../models/quiz.js";

const createQuiz = async (req, res) => {
  try {
    console.log("📥 Incoming quiz data:", req.body);

    const {
      createdby: createdBy,
      classId,
      quizTitle,
      difficulty,
      questions,
    } = req.body;

    if (!questions || !Array.isArray(questions)) {
      return res.status(400).json({ message: "Questions must be an array" });
    }

    const newQuizData = {
      quiztitle: quizTitle,
      classId,
      difficulty,
      createdBy,
      questions: questions.map((q) => {
        if (!Array.isArray(q.options)) {
          throw new Error(
            `Options must be an array for question "${q.text}"`
          );
        }

        return {
          text: q.text,
          options: q.options.map(String), // ensure all options are strings
          correctAnswer: q.correctAnswer,
          marks: q.marks,
          image: q.image || null,
          timeLimit: q.timeLimit || q.timelimit || 60,
        };
      }),
      collaborators: [],
      isActive: false,
    };

    const quiz = new Quiz(newQuizData);
    await quiz.save();

    res.status(201).json({ message: "Quiz created" });
  } catch (error) {
    console.error("❌ Error creating quiz:", error);
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Validation failed", errors: error.errors });
    }
    res.status(500).json({ message: "Failed to create quiz", error: error.message });
  }
};

export { createQuiz };
