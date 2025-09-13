import React from "react";

const Tooltip = ({ label, children, position = "top" }) => {
  const pos = {
    top: {
      tooltip: "bottom-full left-1/2 -translate-x-1/2 mb-3",
      arrow:
        "top-full left-1/2 -translate-x-1/2 -translate-y-1/2", // move up
    },
    bottom: {
      tooltip: "top-full left-1/2 -translate-x-1/2 mt-3",
      arrow:
        "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2", // move down
    },
    left: {
      tooltip: "right-full top-1/2 -translate-y-1/2 mr-3",
      arrow:
        "left-full top-1/2 -translate-y-1/2 -translate-x-1/2", // move left
    },
    right: {
      tooltip: "left-full top-1/2 -translate-y-1/2 ml-3",
      arrow:
        "right-full top-1/2 -translate-y-1/2 translate-x-1/2", // move right
    },
  };

  return (
    <div className="relative group flex">
      {children}
      <div
        className={`absolute ${pos[position].tooltip} 
          opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100
          px-3 py-1 text-sm text-white bg-gray-800 rounded-md shadow-lg 
          transition-all duration-200 ease-out whitespace-nowrap z-10`}
      >
        {label}
        {/* Arrow */}
        <div
          className={`absolute ${pos[position].arrow} w-2 h-2 bg-gray-800 rotate-45`}
        ></div>
      </div>
    </div>
  );
};

export default Tooltip;
