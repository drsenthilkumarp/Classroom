import mongoose from "mongoose";

const fetchAllquiz = async (req, res) => {
    try {
        const quizzes = await mongoose.model('Quiz').find();
        res.status(200).json(quizzes);
    }
    catch (error) {
        console.error("❌ Error fetching quizzes:", error);
        res.status(500).json({ message: "Failed to fetch quizzes", error: error.message });
    }
};

export { fetchAllquiz };