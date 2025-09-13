import React, { useState } from "react";

const Inputbox = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  name,
  errorMessage = "",
  icon: Icon, // 👈 take icon component as prop
}) => {
  const [touched, setTouched] = useState(false);
  const showError = (required && touched && !value) || errorMessage;

  return (
    <div className="mb-4 w-full">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <span className="absolute left-3 text-gray-400">
            <Icon className="w-5 h-5" />
          </span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onBlur={() => setTouched(true)}
          onChange={onChange}
          required={required}
          className={`w-full ${
            Icon ? "pl-10" : "pl-3"
          } pr-3 py-3 bg-white border rounded-lg text-base text-gray-800 shadow-sm 
          placeholder:text-gray-400 placeholder:italic 
          focus:outline-none focus:ring-2 transition
          ${
            showError
              ? "border-red-500 focus:border-red-500 focus:ring-red-400"
              : "border-gray-300 focus:border-purple-600 focus:ring-purple-400"
          }`}
        />
      </div>

      {showError && (
        <p className="mt-1 italic text-sm text-red-500 font-medium animate-fadeIn">
          ⚠ {errorMessage || "This field is required"}
        </p>
      )}
    </div>
  );
};

export default Inputbox;
