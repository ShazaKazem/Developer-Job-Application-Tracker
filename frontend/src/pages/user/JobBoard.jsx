import { useState, useEffect, useMemo, useCallback } from "react";

import JobSearch from "../../components/jobs/JobSearch";
import JobFilter from "../../components/jobs/JobFilters";
import JobList from "../../components/jobs/JobList";

import { useAuth } from "../../context/AuthContext";
import jobService from "../../services/jobService";
import savedJobService from "../../services/savedJobService";

const JobBoard = () => {
  const { user } = useAuth();

  const [searchValue, setSearchValue] = useState("");

  const [filters, setFilters] = useState({
    location: "",
    type: "",
    experience: "",
    sortBy: "az",
  });

  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [savedRecords, setSavedRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs and saved jobs
  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) {
        setJobs([]);
        setSavedJobs([]);
        setSavedRecords([]);
        setError("Please log in to view jobs.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [jobsData, savedData] = await Promise.all([
          jobService.getAllJobs(),
          savedJobService.getUserSavedJobs(user.id),
        ]);

        setJobs(jobsData);
        setSavedRecords(savedData);
        setSavedJobs(savedData.map((item) => String(item.jobId)));
      } catch (err) {
        setError(err.message || "Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.id]);

  // Save or remove a job
  const handleSaveJob = useCallback(
    async (jobId) => {
      if (!user?.id) {
        setError("Please log in to save jobs.");
        return;
      }

      try {
        setError("");

        const existingRecord = savedRecords.find(
          (item) => String(item.jobId) === String(jobId),
        );

        if (existingRecord) {
          await savedJobService.removeSavedJob(existingRecord.id);

          setSavedRecords((current) =>
            current.filter((item) => item.id !== existingRecord.id),
          );

          setSavedJobs((current) =>
            current.filter((id) => id !== String(jobId)),
          );
        } else {
          const newRecord = await savedJobService.saveJob(user.id, jobId);

          setSavedRecords((current) => {
            const alreadyExists = current.some(
              (item) => String(item.jobId) === String(jobId),
            );

            return alreadyExists ? current : [...current, newRecord];
          });

          setSavedJobs((current) =>
            current.includes(String(jobId))
              ? current
              : [...current, String(jobId)],
          );
        }
      } catch (err) {
        setError(err.message || "Failed to update saved jobs.");
      }
    },
    [user?.id, savedRecords],
  );

  // Search, filter, and sort jobs using useMemo
  const filteredJobs = useMemo(() => {
    const search = searchValue.toLowerCase().trim();

    return jobs
      .filter((job) => {
        const matchesSearch =
          (job.title || "").toLowerCase().includes(search) ||
          (job.company || "").toLowerCase().includes(search);

        const matchesLocation =
          !filters.location || job.location === filters.location;

        const matchesType = !filters.type || job.type === filters.type;

        const matchesExperience =
          !filters.experience || job.experience === filters.experience;

        return (
          matchesSearch && matchesLocation && matchesType && matchesExperience
        );
      })
      .sort((a, b) => {
        const titleA = (a.title || "").toLowerCase();
        const titleB = (b.title || "").toLowerCase();

        const companyA = (a.company || "").toLowerCase();
        const companyB = (b.company || "").toLowerCase();

        switch (filters.sortBy) {
          case "za":
            return titleB.localeCompare(titleA);

          case "company-az":
            return companyA.localeCompare(companyB);

          case "company-za":
            return companyB.localeCompare(companyA);

          default:
            return titleA.localeCompare(titleB);
        }
      });
  }, [jobs, searchValue, filters]);

  return (
    <div className="min-h-full space-y-6 bg-light-bg text-light-text transition-colors duration-300 dark:bg-dark-bg dark:text-dark-text">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-light-text dark:text-dark-text">
          Find Your Next Job
        </h1>

        <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
          Discover opportunities that match your skills and career goals.
        </p>
      </div>

      {/* Search */}
      <JobSearch searchValue={searchValue} onSearchChange={setSearchValue} />

      {/* Filters and Sorting */}
      <JobFilter filters={filters} onFilterChange={setFilters} />

      {/* Jobs List */}
      {loading ? (
        <div className="rounded-xl border border-light-border bg-light-surface p-8 text-center text-light-muted dark:border-dark-border dark:bg-dark-surface dark:text-dark-muted">
          Loading jobs...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
          {error}
        </div>
      ) : (
        <>
          <div>
            <h2 className="text-lg font-semibold text-light-text dark:text-dark-text">
              Available Jobs
            </h2>

            <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
              {filteredJobs.length} jobs found
            </p>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-light-border bg-light-surface p-8 text-center dark:border-dark-border dark:bg-dark-surface">
              <p className="font-medium text-light-text dark:text-dark-text">
                No jobs found
              </p>

              <p className="mt-2 text-sm text-light-muted dark:text-dark-muted">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <JobList
              jobs={filteredJobs}
              savedJobs={savedJobs}
              onSave={handleSaveJob}
            />
          )}
        </>
      )}
    </div>
  );
};

export default JobBoard;
