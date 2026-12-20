
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import savedJobService from "../../services/savedJobService";
import jobService from "../../services/jobService";
import api from "../../services/api.js";

const SavedJobs = () => {
  const [savedRecords, setSavedRecords] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        setLoading(true);
        setError("");

        // Temporary test user until Login integration is completed
        const usersResponse = await api.get("/users");
        const testUser = usersResponse.data[0];

        if (!testUser) {
          throw new Error("No user found in the database.");
        }

        const [savedData, jobsData] = await Promise.all([
          savedJobService.getUserSavedJobs(testUser.id),
          jobService.getAllJobs(),
        ]);

        setSavedRecords(savedData);

        const savedJobIds = savedData.map((item) => String(item.jobId));

        setJobs(
          jobsData.filter((job) =>
            savedJobIds.includes(String(job.id))
          )
        );
      } catch (err) {
        setError(err.message || "Failed to load saved jobs.");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    const search = searchValue.toLowerCase();

    return jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(search) ||
        job.company.toLowerCase().includes(search) ||
        job.location.toLowerCase().includes(search)
    );
  }, [jobs, searchValue]);

  const handleRemoveJob = async (jobId) => {
    try {
      const record = savedRecords.find(
        (item) => String(item.jobId) === String(jobId)
      );

      if (!record) return;

      await savedJobService.removeSavedJob(record.id);

      setSavedRecords((current) =>
        current.filter((item) => item.id !== record.id)
      );

      setJobs((current) =>
        current.filter((job) => String(job.id) !== String(jobId))
      );
    } catch (err) {
      setError(err.message || "Failed to remove saved job.");
    }
  };

  if (loading) {
    return (
      <p className="py-10 text-center text-gray-500">
        Loading saved jobs...
      </p>
    );
  }

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-600">
        {error}
      </p>
    );
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            YOUR CAREER
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            Saved Jobs
          </h1>

          <p className="mt-2 text-gray-500">
            Keep track of the opportunities you are interested in.
          </p>
        </div>

        <Link
          to="/jobs"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          + Find More Jobs
        </Link>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-indigo-100 text-2xl">
            🔖
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">
              Total Saved Jobs
            </p>

            <h2 className="text-3xl font-bold text-gray-900">
              {jobs.length}
            </h2>
          </div>
        </div>
      </div>

      {jobs.length > 0 && (
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search saved jobs by title, company, or location..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      )}

      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Your Bookmarked Opportunities
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"} found
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-indigo-50 text-3xl">
            🔖
          </div>

          <h3 className="mt-5 text-xl font-semibold text-gray-900">
            No saved jobs yet
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            You haven't saved any jobs yet. Explore the job board and bookmark opportunities that match your career goals.
          </p>

          <Link
            to="/jobs"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Explore Jobs
          </Link>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <p className="font-medium text-gray-700">
            No jobs match your search.
          </p>

          <button
            onClick={() => setSearchValue("")}
            className="mt-3 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {job.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-indigo-600">
                    {job.company}
                  </p>
                </div>

                <button
                  onClick={() => handleRemoveJob(job.id)}
                  title="Remove from saved jobs"
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                >
                  Remove
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-600">
                  📍 {job.location}
                </span>

                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs text-indigo-600">
                  {job.type}
                </span>

                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs text-green-700">
                  {job.experience}
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-gray-600">
                {job.description}
              </p>

              {job.skills && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-gray-200 px-2.5 py-1 text-xs text-gray-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                <Link
                  to={`/jobs/${job.id}`}
                  className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                >
                  View Details →
                </Link>

                <span className="text-xs text-gray-400">
                  Saved Job
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
