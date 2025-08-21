import React from "react";

export default function PreviewModal({ onClose, quizTitle, questions }) {

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      {/* Modal box */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 bg-white rounded-2xl shadow-xl transform transition-all duration-300"
      >
        {/* Close button */}
        <button
          onClick={onClose}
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

        {/* Title */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">{quizTitle || "Untitled Quiz"}</h1>
          <p className="text-gray-500 mt-1">Preview your quiz before saving</p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {questions.length === 0 ? (
            <p className="text-center text-gray-500">No questions added yet.</p>
          ) : (
            questions.map((q, qIndex) => (
              <div
                key={qIndex}
                className="bg-white p-5 rounded-xl shadow border border-gray-200"
              >
                {/* Question text */}
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                  Q{qIndex + 1}. {q.text || "Untitled Question"}
                </h2>

                {/* Image */}
                {q.image && (
                  <div className="mb-3">
                    <img
                      src={q.image}
                      alt={`Question ${qIndex + 1}`}
                      className="max-h-56 rounded-lg shadow-sm border border-gray-200"
                    />
                  </div>
                )}

                {/* Options */}
                <ul className="space-y-2">
                  {q.options.map((opt, optIndex) => (
                    <li
                      key={optIndex}
                      className={`px-4 py-2 rounded-md border ${
                        q.correctAnswer === optIndex
                          ? "bg-green-50 border-green-400 text-green-700 font-medium"
                          : "bg-gray-50 border-gray-200 text-gray-700"
                      }`}
                    >
                      {String.fromCharCode(65 + optIndex)}. {opt}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
