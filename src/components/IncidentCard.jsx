import React from "react";
import {
  formatTimestamp,
  getPriorityBadgeClass,
  getPriorityCardAccent,
  getSeverityClass,
  getStatusClass,
} from "../utils/helper";
import { Badge } from "./ui/Badge";

const IncidentCard = ({ incidents, assignedRobotNames }) => {
  return (
    <div
      className={`rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5 ${getPriorityCardAccent(incidents.priority)}`}
    >
      <div>
        {/* Card Header: Title */}
        <h3 className="font-bold text-gray-800 text-base leading-snug mb-3">
          {incidents.title}
        </h3>

        {/* Priority & Severity Badges */}
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <Badge
            children={`P${incidents.priority}`}
            className={`${getPriorityBadgeClass(incidents.priority)}`}
          />
          <Badge
            children={incidents.severity}
            className={`${getSeverityClass(incidents.severity)}`}
          />
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
          {incidents.description}
        </p>

        {/* Details */}
        <div className="space-y-1.5 mb-4 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <span>📍</span>
            <span className="font-medium text-gray-700">
              {incidents.location}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>👤</span>
            <span>
              Reported by:{" "}
              <span className="font-medium text-gray-700">
                {incidents.reportedBy}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>🕒</span>
            <span className="font-medium text-gray-700">
              {formatTimestamp(incidents.timestamp)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 pt-4 mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400">Status:</span>
          <Badge
            children={incidents.status}
            className={`${getStatusClass(incidents.status)}`}
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-gray-400">Robots:</span>
          {assignedRobotNames.length > 0 ? (
            assignedRobotNames.map((name) => (
              <span
                key={name}
                className="px-2.5 py-0.5 bg-slate-100 text-slate-700 border border-slate-200/50 rounded-md text-[10px] font-bold flex items-center gap-1"
              >
                🤖 {name}
              </span>
            ))
          ) : (
            <span className="text-[10px] text-gray-400 italic">
              None assigned
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default IncidentCard;
