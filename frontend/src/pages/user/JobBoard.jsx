
import { useState, useEffect } from "react";

import JobSearch from "../../components/jobs/JobSearch";
import JobFilter from "../../components/jobs/JobFilters";
import JobList from "../../components/jobs/JobList";

import jobService from "../../services/jobService";
import savedJobService from "../../services/savedJobService";
import api from "../../services/api.js";

const JobBoard = () => {
  const [searchValue, setSearchValue] = useState("");

  const [filters, setFilters] = useState({
    location: "",
    type: "",
    experience: "",
  });

  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [savedRecords, setSavedRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState(null);

  // Fetch jobs and saved jobs
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const jobsData = await jobService.getAllJobs();
        setJobs(jobsData);

        // Temporary test user until Login integration is completed
        const usersResponse = await api.get("/users");
        const testUser = usersResponse.data[0];

        if (!testUser) {
          throw new Error("No user found in the database.");
        }

        setUserId(testUser.id);

        const savedData =
          await savedJobService.getUserSavedJobs(testUser.id);

        setSavedRecords(savedData);
        setSavedJobs(savedData.map((item) => String(item.jobId)));
      } catch (err) {
        setError(err.message || "Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Save or remove a job
  const handleSaveJob = async (jobId) => {
    if (!userId) return;

    try {
      const existingRecord = savedRecords.find(
        (item) => String(item.jobId) === String(jobId)
      );

      if (existingRecord) {
        await savedJobService.removeSavedJob(existingRecord.id);

        setSavedRecords((current) =>
          current.filter((item) => item.id !== existingRecord.id)
        );

        setSavedJobs((current) =>
          current.filter((id) => id !== String(jobId))
        );
      } else {
        const newRecord = await savedJobService.saveJob(userId, jobId);

        setSavedRecords((current) => [...current, newRecord]);

        setSavedJobs((current) => [...current, String(jobId)]);
      }
    } catch (err) {
      setError(err.message || "Failed to update saved jobs.");
    }
  };

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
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

      {loading ? (
        <p className="text-center text-gray-500">
          Loading jobs...
        </p>
      ) : error ? (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </p>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
};

export default JobBoard;
