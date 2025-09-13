import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import SecondNav from "../Components/SecondNav";
import { classGet, classPost, downloadFile } from "../services/Endpoint";
import toast from "react-hot-toast";
import CreateModal from "../Components/modals/quizzmodals/CreateModal";
import "../styles/QuizAdmin.css";
import {
  FaUser,
  FaPlay,
  FaEdit,
  FaSearch,
  FaFilter,
  FaTrash,
} from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Inputbox from "../Components/input/Inputbox";
import SelectBox from "../Components/input/Selectbox";
import Button from "../Components/button/button";
import Tooltip from "../Components/tooltip/tooltip";

const QuizAdmin = () => {
  const { id } = useParams();
  const api = import.meta.env.VITE_API_URL;
  const [classData, setClassData] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [quizTitle, setQuizTitle] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const [questions, setQuestions] = useState([
    {
      text: "",
      options: ["", "", "", ""],
      correctAnswer: null,
      image: null,
      marks: 1,
      errors: { text: "", options: "", correctAnswer: "", marks: "" },
      timelimit: 60,
    },
  ]);
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  // Filter logic
  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch = quiz.quiztitle
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesDifficulty =
      difficultyFilter === "All" || quiz.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const classResponse = await classGet(`/class/getclass/${id}`);
        setClassData(classResponse.data.classData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        setError("Failed to load data. Please try again later.");
        toast.error("Failed to load data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleCloseQuizz = () => {
    setShowForm(false);
    setQuizTitle("");
    setDifficulty("");
    setErrors({});
    setQuestions([
      {
        text: "",
        options: ["", "", "", ""],
        correctAnswer: null,
        image: null,
        marks: 1,
        errors: { text: "", options: "", correctAnswer: "", marks: "" },
        timelimit: 60,
      },
    ]);
  };

  const handleSaveQuiz = async () => {
    let hasError = false;
    const newErrors = {};

    if (quizTitle.trim() === "") {
      newErrors.quizTitle = "Quiz title is required";
      hasError = true;
    }
    if (difficulty.trim() === "") {
      newErrors.difficulty = "Choose the difficulty level";
      hasError = true;
    }

    const validatedQuestions = questions.map((q) => {
      const qErrors = {};

      if (!q.text || q.text.trim() === "") {
        qErrors.text = "Please enter a question.";
        hasError = true;
      }

      let cleanedOptions = q.options.map((o) => o.trim());
      let nonEmptyOptions = cleanedOptions.filter((o) => o !== "");

      if (nonEmptyOptions.length < 2) {
        qErrors.options = "At least 2 options are required.";
        hasError = true;
      }

      while (nonEmptyOptions.length < 2) {
        nonEmptyOptions.push("");
      }

      if (
        q.correctAnswer === null ||
        q.correctAnswer >= nonEmptyOptions.length ||
        nonEmptyOptions[q.correctAnswer] === ""
      ) {
        qErrors.correctAnswer = "Please select a valid correct answer.";
        hasError = true;
      }

      if (!q.marks || Number(q.marks) <= 0) {
        qErrors.marks = "Please enter a valid mark.";
        hasError = true;
      }

      if (!q.timelimit || Number(q.timelimit) <= 0) {
        qErrors.timelimit = "Please provide a valid time limit.";
        hasError = true;
      }

      return {
        ...q,
        options: nonEmptyOptions,
        errors: qErrors,
      };
    });

    setQuestions(validatedQuestions);
    setErrors(newErrors);

    if (hasError) return;

    const cleanedQuestions = validatedQuestions.map(({ errors, ...rest }) => ({
      ...rest,
      options: rest.options.filter((o) => o !== ""),
    }));

    try {
      const res = await fetch(`${api}/quizz/createquizz`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          createdby: localStorage.getItem("id"),
          classId: id,
          quizTitle,
          difficulty,
          questions: cleanedQuestions,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("❌ Backend error:", data);
        alert(`Something went wrong: ${data.message || "Unknown error"}`);
        return;
      }
      toast.success("Quiz created successfully!");
      handlefetchQuizzes();
      setIsSaved(true);
      onClose();
    } catch (error) {
      console.error("❌ Network or fetch error:", error);
    }
  };

  const handlefetchQuizzes = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${api}/quizz/fetchclassquiz`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ classId: id }),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error("❌ Backend error:", data);
        toast.error(`Error: ${data.message || "Unknown error"}`);
        setIsLoading(false);
        return;
      }
      setQuizzes(data);
      setIsLoading(false);
    } catch (error) {
      console.error("❌ Network or fetch error:", error);
      toast.error(`Fetch error: ${error.message}`);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handlefetchQuizzes();
  }, []);

  return (
    <div className="page-container">
      <div className="card-container">
        <div className="second-nav">
          <SecondNav classId={id} />
        </div>
        <h2 className="class-name">
          {classData?.ClassName || "No class data"}
        </h2>
        <button
          style={{
            padding: "10px 20px",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
          onClick={() => setShowForm(true)}
          className="bg-purple-600"
        >
          Create Quiz
        </button>

        <div className="mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div className="w-full">
              <Inputbox
                icon={FaSearch}
                type="text"
                placeholder={"Search quizzes"}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-[30%]">
              <SelectBox
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                icon={FaFilter}
                options={[
                  { label: "All", value: "All" },
                  { label: "Easy", value: "Easy" },
                  { label: "Medium", value: "Medium" },
                  { label: "Hard", value: "Hard" },
                ]}
              />
            </div>
          </div>

          {/* Quiz Cards */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <AiOutlineLoading3Quarters className="animate-spin text-3xl text-purple-600" />
              </div>
            ) : filteredQuizzes.length === 0 ? (
              <p className="text-gray-500 text-center text-lg">
                No quizzes found.
              </p>
            ) : (
              filteredQuizzes.map((quiz) => (
                <div
                  key={quiz._id}
                  className="flex justify-between items-center p-6 bg-white rounded-lg border border-gray-200 
                   hover:border-purple-500 hover:shadow-md transition-all duration-200"
                >
                  {/* Left Content */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {quiz.quiztitle}
                    </h3>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                      <span>
                        Questions:{" "}
                        <span className="font-medium text-gray-900">
                          {quiz.numQuestions}
                        </span>
                      </span>
                      <span>
                        Score:{" "}
                        <span className="font-medium text-gray-900">
                          {quiz.totalMarks}
                        </span>
                      </span>
                      <span>
                        Time:{" "}
                        <span className="font-medium text-gray-900">
                          {quiz.totalTime} min
                        </span>
                      </span>
                    </div>

                    {/* Difficulty & Creator */}
                    <div className="flex items-center gap-4 text-sm">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                          quiz.difficulty === "Easy"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : quiz.difficulty === "Medium"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        }`}
                      >
                        {quiz.difficulty}
                      </span>

                      <span className="flex items-center gap-1 text-gray-600">
                        <FaUser className="text-gray-400" />
                        <span>{quiz.createdBy?.name || "Unknown"}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex gap-2">
                    <Tooltip label="Start Quiz" position="top">
                      <Button>
                        <FaPlay />
                      </Button>
                    </Tooltip>

                    <Tooltip label="Edit Quiz" position="top">
                      <Button variant="outline">
                        <FaEdit className="text-black" />
                      </Button>
                    </Tooltip>

                    <Tooltip label="Delete Quiz" position="top">
                      <Button variant="danger">
                        <FaTrash />
                      </Button>
                    </Tooltip>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <CreateModal
          onClose={handleCloseQuizz}
          questions={questions}
          setQuestions={setQuestions}
          setDifficulty={setDifficulty}
          setQuizTitle={setQuizTitle}
          difficulty={difficulty}
          quizTitle={quizTitle}
          setErrors={setErrors}
          errors={errors}
          handleSaveQuiz={handleSaveQuiz}
          isSaved={isSaved}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default QuizAdmin;
