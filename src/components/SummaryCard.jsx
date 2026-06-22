import React from "react";

const SummaryCard = ({ label, value, icon: Icon }) => {
  return (
    <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow flex items-center justify-between border border-white/20">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
          {label}
        </p>
        <h3 className="text-2xl font-black text-indigo-600 mt-1">{value}</h3>
      </div>
      <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-lg shadow-inner">
        {Icon && <Icon className="w-5 h-5 " />}
      </div>
    </div>
  );
};

export default SummaryCard;
