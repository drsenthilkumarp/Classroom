import React, { useState, useRef } from "react";
import Inputbox from "../../input/Inputbox";
import Preview from "../../quizz/Preview";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Button from "../../button/button";

const WarningModal = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      <div className="relative bg-white p-6 rounded-xl shadow-xl max-w-sm w-full text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Unsaved Changes
        </h3>
        <p className="text-gray-600 mb-6">
          You have unsaved changes. Are you sure you want to close?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Discard
          </button>
        </div>
      </div>
    </div>
  );
};

const CreateModal = ({
  onClose,
  handleSaveQuiz,
  isSaved,
  questions,
  setQuestions,
  quizTitle,
  difficulty,
  setQuizTitle,
  setDifficulty,
  errors,
  setErrors,
  isLoading,
}) => {
  const userid = localStorage.getItem("id");

  const fileInputRefs = useRef([]);
  const [showPreview, setPreview] = useState(false);
  const [warning, setWarning] = useState("");
  const [showWarning, setShowWarning] = useState(false);

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].text = value;
    setQuestions(updated);
  };

  const handleMarksChange = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].marks = value === "" ? "" : Number(value); // allow empty string for validation
    setQuestions(updated);
  };

  const handleTimelimitChange = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].timelimit = value === "" ? "" : Number(value); // allow empty string for validation
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = value;
    setQuestions(updated);
  };

  const handleAddOption = (qIndex) => {
    const updated = [...questions];
    updated[qIndex].options.push("");
    setQuestions(updated);
  };

  const handleRemoveOption = (qIndex, optIndex) => {
    const updated = [...questions];
    updated[qIndex].options.splice(optIndex, 1);
    setQuestions(updated);
  };

  const handleRemoveQuestion = (index) => {
    const updated = [...questions];
    updated.splice(index, 1); // remove by index
    setQuestions(updated);
  };

  const handleImageUpload = (qIndex, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const updated = [...questions];
      updated[qIndex].image = reader.result;
      setQuestions(updated);
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleRemove = (qIndex) => {
    const updated = [...questions];
    updated[qIndex].image = null;
    setQuestions(updated);

    if (fileInputRefs.current[qIndex]) {
      fileInputRefs.current[qIndex].value = "";
    }
  };

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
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

  // 🟣 Confirm before closing if not saved
  const hasUnsavedChanges = () => {
    if (quizTitle.trim() !== "") return true;
    return questions.some(
      (q) =>
        q.text.trim() !== "" ||
        q.options.some((opt) => opt.trim() !== "") ||
        q.image !== null
    );
  };

  const handleClose = () => {
    if (!isSaved && hasUnsavedChanges()) {
      setShowWarning(true); // show custom warning modal
    } else {
      onClose();
    }
  };

  const confirmClose = () => {
    setShowWarning(false);
    onClose();
  };

  if (showPreview)
    return (
      <Preview
        quizTitle={quizTitle}
        questions={questions}
        onClose={() => setPreview(false)}
      />
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center ">
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 bg-white rounded-2xl shadow-xl transform transition-all duration-300"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Create Quiz</h2>

        <Inputbox
          label="Quiz Title"
          placeholder="Enter the quiz title"
          name="quizTitle"
          value={quizTitle}
          onChange={(e) => setQuizTitle(e.target.value)}
          required={true}
          errorMessage={errors.quizTitle}
        />

        <div className="mb-5">
          <label className="block text-base font-medium text-gray-700 mb-2">
            Difficulty Level <span className="text-red-500">*</span>
          </label>

          <div className="flex gap-3">
            {["Easy", "Medium", "Hard"].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`px-5 py-1 rounded-lg font-medium border transition-all
          ${
            difficulty === level
              ? "bg-purple-600 text-white border-purple-600 shadow-md focus:border-purple-600"
              : "bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100"
          }`}
              >
                {level}
              </button>
            ))}
          </div>

          {/* Hint */}
          {errors.difficulty && (
            <p className="mt-2 italic text-sm font-semibold text-red-500">
              ⚠ Choose the difficulty of this quiz.
            </p>
          )}
        </div>

        {questions.map((q, qIndex) => (
          <div
            key={qIndex}
            className="border border-gray-200 rounded-xl p-5 mb-6 shadow-sm bg-gray-50"
          >
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Question {qIndex + 1}
              </h3>
              {qIndex !== 0 && (
                <button
                  onClick={() => handleRemoveQuestion(qIndex)}
                  className="text-red-600 hover:text-red-800 font-semibold"
                >
                  Remove
                </button>
              )}
            </div>

            <Inputbox
              label="Question Text"
              placeholder="Enter your question"
              name={`question-${qIndex}`}
              value={q.text}
              onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
              required={true}
              errorMessage={q?.errors?.text}
            />

            {/* Remove button */}

            <div className="mb-4">
              <label className="block text-base font-medium text-gray-700 mb-2">
                Upload Image (optional)
              </label>
              <div className="flex gap-3">
                <input
                  type="file"
                  accept="image/*"
                  ref={(el) => (fileInputRefs.current[qIndex] = el)}
                  onChange={(e) =>
                    handleImageUpload(qIndex, e.target.files[0] || null)
                  }
                  className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
                               file:rounded-md file:border-0 file:text-sm file:font-semibold
                               file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
                />
                {q.image && (
                  <button
                    onClick={() => handleRemove(qIndex)}
                    className="px-2 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              {q.image && (
                <div className="mt-3">
                  <img
                    src={q.image}
                    alt="Preview"
                    className="max-h-40 rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              {q.options.map((opt, optIndex) => (
                <div
                  key={optIndex}
                  className="flex items-center gap-3 bg-white p-2 rounded-lg"
                >
                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={q.correctAnswer === optIndex + 1}
                    onChange={() => handleCorrectAnswer(qIndex, optIndex + 1)}
                    className="text-purple-600 border-none outline-none focus:ring-purple-500 "
                  />
                  <input
                    type="text"
                    placeholder={`Option ${optIndex + 1}`}
                    value={opt}
                    onChange={(e) =>
                      handleOptionChange(qIndex, optIndex, e.target.value)
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-gray-800 
                               placeholder:text-gray-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-400"
                  />
                  {q.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(qIndex, optIndex)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            {q.errors.options && (
              <p className="text-red-500 font-semibold text-sm italic">
                ⚠ {q.errors.options}
              </p>
            )}
            {q.errors.correctAnswer && (
              <p className="text-red-500 font-semibold text-sm italic">
                ⚠ {q.errors.correctAnswer}
              </p>
            )}

            <button
              type="button"
              onClick={() => handleAddOption(qIndex)}
              className="mt-3 mb-4 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg"
            >
              + Add Option
            </button>
            <div className="flex w-full justify-between gap-3">
              <Inputbox
                label={"Enter the marks"}
                type="number"
                placeholder={"Enter marks for this question"}
                value={q.marks}
                onChange={(e) => handleMarksChange(qIndex, e.target.value)}
                required={true}
                errorMessage={q.errors.marks}
              />
              <Inputbox
                label={"Time limit (in seconds)"}
                type="number"
                placeholder={"Enter the timelimit for this question"}
                value={q.timelimit}
                onChange={(e) => handleTimelimitChange(qIndex, e.target.value)}
                required={true}
                errorMessage={q.errors.timelimit}
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={handleAddQuestion}
          className="w-full py-2 mb-6 bg-blue-50 text-purple-700 font-medium rounded-lg hover:bg-blue-100 transition cursor-pointer"
        >
          + Add Another Question
        </button>

        {warning === "All options are required for each question." && (
          <p>{warning}</p>
        )}
        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={() => setPreview(true)}
            className="px-3 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition cursor-pointer"
          >
            Preview
          </button>
          <Button
            onClick={handleSaveQuiz}
            disabled={isLoading}
          >
            {isLoading && !isSaved ? (
              <div className="flex items-center gap-2">
                <AiOutlineLoading3Quarters className="animate-spin text-2xl text-white" />
                <div>Save Quiz</div>
              </div>
            ) : (
              "Save Quiz"
            )}
          </Button>
        </div>
      </div>
      {/* Custom Warning Modal */}
      {showWarning && (
        <WarningModal
          onCancel={() => setShowWarning(false)}
          onConfirm={confirmClose}
        />
      )}
    </div>
  );
};

export default CreateModal;
