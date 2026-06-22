export const getStatusClass = (status) => {
  if (status === "pending")
    return "bg-amber-50 text-amber-700 border border-amber-200/60";
  if (status === "in-progress")
    return "bg-indigo-50 text-indigo-700 border border-indigo-200/60";
  return "bg-slate-50 text-slate-600 border border-slate-200/60";
};

export const getSeverityClass = (severity) => {
  if (severity === "critical")
    return "bg-red-50 text-red-700 border border-red-200/60";
  if (severity === "high")
    return "bg-orange-50 text-orange-700 border border-orange-200/60";
  if (severity === "medium")
    return "bg-sky-50 text-sky-700 border border-sky-200/60";
  return "bg-emerald-50 text-emerald-700 border border-emerald-200/60";
};

export const getPriorityBadgeClass = (priority) => {
  if (priority === 1) return "bg-red-50 text-red-700 border border-red-200/60";
  if (priority === 2)
    return "bg-orange-50 text-orange-700 border border-orange-200/60";
  if (priority === 3)
    return "bg-yellow-50 text-yellow-700 border border-yellow-200/60";
  return "bg-emerald-50 text-emerald-700 border border-emerald-200/60";
};

export const getPriorityCardAccent = (priority) => {
  if (priority === 1) return "bg-red-200 ring-2 ring-red-500 ring-inset";
  if (priority === 2) return "bg-orange-200";
  if (priority === 3) return "bg-yellow-200";
  return "bg-white";
};

export const formatTimestamp = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};
