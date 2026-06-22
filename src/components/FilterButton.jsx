import React from "react";

const FilterButton = ({ label, value, selected, onClick }) => {
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-4 py-1.5 rounded-lg text-xs font-bold capitalize transition-all duration-200 cursor-pointer ${
        selected
          ? "bg-white text-blue-700 shadow-sm"
          : "text-gray-600 hover:text-gray-900"
      }`}
    >
      {label}
    </button>
  );
};

export default FilterButton;
