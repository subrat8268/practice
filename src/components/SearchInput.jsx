import React from "react";

const SearchInput = ({ id, label, placeholder, value, onChange }) => {
  return (
    <div className="flex-1 min-w-70">
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5"
      >
        {label}
      </label>

      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
      />
    </div>
  );
};

export default SearchInput;
