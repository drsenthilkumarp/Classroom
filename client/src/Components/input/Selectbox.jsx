import { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaCheck } from "react-icons/fa";

const SelectBox = ({
  label,
  name,
  value,
  onChange,
  required = false,
  options = [],
  errorMessage = "",
  icon: Icon,
}) => {
  const [touched, setTouched] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const showError = (required && touched && !value) || errorMessage;

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val) => {
    setTouched(true);
    onChange({ target: { name, value: val } }); // mimic native event
    setOpen(false);
  };

  return (
    <div className="mb-4 w-full" ref={dropdownRef}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative w-full">
        <div
          tabIndex={0 ? 1 : 0}
          className={`relative w-full cursor-pointer rounded-lg border bg-white py-3 px-3 shadow-sm transition 
            ${Icon ? "pl-10" : ""} 
            ${
            showError
                ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-400"
                : "border-gray-300 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-400"
            }`}
          onClick={() => setOpen((prev) => !prev)}
        >
          {Icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Icon className="w-5 h-5" />
            </span>
          )}
          <span className="block truncate text-gray-800">
            {options.find((opt) => opt.value === value)?.label ||
              "-- No Options found --"}
          </span>
          <span className="absolute inset-y-0 right-3 flex items-center">
            <FaChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </span>
        </div>

        {/* dropdown */}
        {open && (
          <ul className="absolute left-0 right-0 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg z-20">
            {options.map((opt, idx) => (
              <li
                key={idx}
                onClick={() => handleSelect(opt.value)}
                className={`cursor-pointer select-none px-4 py-2 text-sm 
                  hover:bg-purple-100 hover:text-purple-900
                  ${
                    opt.value === value
                      ? "bg-purple-50 font-medium text-purple-700"
                      : "text-gray-800"
                  }`}
              >
                <div className="flex items-center gap-2">
                  {opt.value === value && (
                    <FaCheck className="w-4 h-4 text-purple-600" />
                  )}
                  <span>{opt.label}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showError && (
        <p className="mt-1 italic text-sm text-red-500 font-medium animate-fadeIn">
          ⚠ {errorMessage || "This field is required"}
        </p>
      )}
    </div>
  );
};

export default SelectBox;
