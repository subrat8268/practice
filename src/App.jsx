import React, { useEffect, useState } from "react";
import { incidents, robots } from "./data";
import SummaryCard from "./components/SummaryCard";
import { Database, Hourglass, Settings } from "lucide-react";
import IncidentCard from "./components/IncidentCard";
import FilterButton from "./components/FilterButton";
import SearchInput from "./components/SearchInput";

const App = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const searchedIncidents = incidents.filter((inc) => {
    const query = debouncedSearch.toLowerCase();

    return (
      inc.title.toLowerCase().includes(query) ||
      inc.description.toLowerCase().includes(query) ||
      inc.location.toLowerCase().includes(query) ||
      inc.status.toLowerCase().includes(query) ||
      inc.reportedBy.toLowerCase().includes(query) ||
      inc.id.toString().includes(query)
    );
  });

  const finalIncidents = searchedIncidents.filter((inc) => {
    if (statusFilter === "all") return true;
    return inc.status === statusFilter;
  });

  const sortedIncidents = [...finalIncidents];

  if (sortOrder === "priority")
    sortedIncidents.sort((a, b) => a.priority - b.priority);

  const pendingIncidents = finalIncidents.filter(
    (inc) => inc.status === "pending",
  ).length;
  const inProgressIncidents = finalIncidents.filter(
    (inc) => inc.status === "in-progress",
  ).length;

  useEffect(() => {
    setIsLoading(true);
    setError("");

    const timer = setTimeout(() => {
      try {
        setDebouncedSearch(search);
        setIsLoading(false);
      } catch (err) {
        setError("Something went wrong while searching.");
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center justify-center sm:justify-start gap-2.5">
          <span>🤖</span> Robot Incident Dashboard
        </h1>
        <p className="text-white/80 text-sm mt-1">
          Monitor and coordinate response operations for active beach incidents.
        </p>
      </div>

      {/* Control Panel */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow border border-white/20">
        {/* Search */}
        <SearchInput
          id="incident-search"
          label="Search Incidents"
          placeholder="Search by title, location, description..."
          value={search}
          onChange={setSearch}
        />

        {/* Status Filters */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
            Filter Status
          </label>
          <div className="flex bg-gray-100 p-1 rounded-xl gap-1">
            {["all", "pending", "in-progress"].map((status) => (
              <FilterButton
                key={status}
                label={status}
                value={status}
                selected={statusFilter === status}
                onClick={setStatusFilter}
              />
            ))}
          </div>
        </div>

        {/* Sort Controls */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
            Sort Order
          </label>
          <div className="flex bg-gray-100 p-1 rounded-xl gap-1">
            {[
              { value: "default", label: "Default" },
              { value: "priority", label: "Priority" },
            ].map((opt) => (
              <FilterButton
                key={opt.value}
                onClick={setSortOrder}
                label={opt.label}
                value={opt.value}
                selected={sortOrder === opt.value}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <SummaryCard
          label="Total Incidents"
          value={finalIncidents.length}
          icon={Database}
        />
        <SummaryCard
          label="Pending"
          value={pendingIncidents}
          icon={Hourglass}
        />
        <SummaryCard
          label="In Progress"
          value={inProgressIncidents}
          icon={Settings}
        />
      </div>

      {/* Incidents Grid */}
      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-sm font-medium">
          {error}
        </div>
      ) : isLoading ? (
        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20 shadow">
          <p className="text-3xl">⏳</p>
          <h3 className="text-lg font-bold text-gray-700 mt-2">Searching...</h3>
          <p className="text-gray-500 text-sm mt-1">
            Filtering incidents for your query.
          </p>
        </div>
      ) : sortedIncidents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedIncidents.map((inc) => {
            const assignedRobotNames = robots
              .filter((robot) => inc.assignedRobots.includes(robot.id))
              .map((robot) => robot.name);

            return (
              <IncidentCard
                key={inc.id}
                incidents={inc}
                assignedRobotNames={assignedRobotNames}
              />
            );
          })}
        </div>
      ) : (
        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20 shadow">
          <p className="text-3xl">🔍</p>
          <h3 className="text-lg font-bold text-gray-700 mt-2">
            No incidents found
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Try adjusting your search query or filters.
          </p>
        </div>
      )}
    </section>
  );
};

export default App;
