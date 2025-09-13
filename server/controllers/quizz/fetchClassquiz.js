import mongoose from "mongoose";

const fetchClassquiz = async (req, res) => {
  const { classId } = req.body;

  try {
    const quizzes = await mongoose
      .model("Quiz")
      .find({ classId })
      .sort({ createdAt: -1 })
      .populate("createdBy", "name") // fetch only 'name' field
      .populate("classId", "ClassName"); // fetch only 'classname' field

    if (!quizzes || quizzes.length === 0) {
      return res.status(404).json({ message: "No quizzes found for this class" });
    }

    // Map through quizzes to add computed fields
    const enrichedQuizzes = quizzes.map((quiz) => {
      const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);
      const totalTimeSeconds = quiz.questions.reduce(
        (sum, q) => sum + q.timeLimit,
        0
      );
      const totalTimeMinutes = Math.ceil(totalTimeSeconds / 60); // convert to minutes and round up
      const numQuestions = quiz.questions.length;

      return {
        ...quiz.toObject(),
        totalMarks,
        totalTime: totalTimeMinutes, // now in minutes
        numQuestions,
      };
    });

    res.status(200).json(enrichedQuizzes);
  } catch (error) {
    console.error("❌ Error fetching quizzes:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch quizzes", error: error.message });
  }
};

export { fetchClassquiz };
