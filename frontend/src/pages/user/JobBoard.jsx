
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

  // Get saved jobs from localStorage
  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs") || "[]");
  });

  // Save or remove a job
  const handleSaveJob = (jobId) => {
    const updatedJobs = savedJobs.includes(jobId)
      ? savedJobs.filter((id) => id !== jobId)
      : [...savedJobs, jobId];

    setSavedJobs(updatedJobs);

    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));

    window.dispatchEvent(new Event("savedJobsUpdated"));
  };

  // Search and filter jobs
  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      job.company.toLowerCase().includes(searchValue.toLowerCase());

    const matchesLocation =
      !filters.location || job.location === filters.location;

    const matchesType =
      !filters.type || job.type === filters.type;

    const matchesExperience =
      !filters.experience || job.experience === filters.experience;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType &&
      matchesExperience
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Find Your Next Job
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Discover opportunities that match your skills and career goals.
        </p>
      </div>

      <JobSearch
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <JobFilter
        filters={filters}
        onFilterChange={setFilters}
      />

      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Available Jobs
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {filteredJobs.length} jobs found
        </p>
      </div>

      <JobList
        jobs={filteredJobs}
        savedJobs={savedJobs}
        onSave={handleSaveJob}
      />
    </div>
  );
};

export default JobBoard;
