import { useState } from "react";

import JobSearch from "../../components/jobs/JobSearch";
import JobFilter from "../../components/jobs/JobFilters";
import JobList from "../../components/jobs/JobList";
import jobsData from "../../data/jobsData";

const JobBoard = () => {
  const [searchValue, setSearchValue] = useState("");

  const [filters, setFilters] = useState({
    location: "",
    type: "",
    experience: "",
  });

  const [sortBy, setSortBy] = useState("default");

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedJobs") || "[]");
    } catch {
      return [];
    }
  });

  const handleSaveJob = (jobId) => {
    const updatedJobs = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updatedJobs);

    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));

    window.dispatchEvent(new Event("savedJobsUpdated"));
  };

  const filteredJobs = jobsData.filter((job) => {
    const search = searchValue.toLowerCase().trim();

    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search);

    const matchesLocation =
      !filters.location || job.location === filters.location;

    const matchesType = !filters.type || job.type === filters.type;

    const matchesExperience =
      !filters.experience || job.experience === filters.experience;

    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === "title-asc") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "title-desc") {
      return b.title.localeCompare(a.title);
    }

    return 0;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find Your Next Job</h1>

        <p className="mt-1 text-sm text-gray-500">
          Discover opportunities that match your skills and career goals.
        </p>
      </div>

      <JobSearch searchValue={searchValue} onSearchChange={setSearchValue} />

      <JobFilter filters={filters} onFilterChange={setFilters} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Available Jobs
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {sortedJobs.length} jobs found
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          aria-label="Sort jobs"
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-500"
        >
          <option value="default">Default Order</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
        </select>
      </div>

      <JobList jobs={sortedJobs} savedJobs={savedJobs} onSave={handleSaveJob} />
    </div>
  );
};

export default JobBoard;
