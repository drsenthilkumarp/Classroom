import React from "react";

const Button = ({
  children,
  icon: Icon,
  variant = "primary",
  onClick,
  className = "",
  disabled = false,
  ...props
}) => {
  const baseStyles =
    `flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1`;

  const variants = {
    primary: `bg-purple-600 text-white hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed disabled:text-gray-200`,
    outline: `border border-purple-600 text-purple-600 hover:bg-purple-50 disabled:border-gray-300 disabled:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed`,
    danger: `border border-red-600 text-red-600 hover:bg-red-50 disabled:border-gray-300 disabled:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed`,
    ghost: `text-gray-600 hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed`,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
};

export default Button;
