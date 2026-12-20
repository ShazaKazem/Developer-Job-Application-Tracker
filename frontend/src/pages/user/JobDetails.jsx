
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import jobService from "../../services/jobService";

import JobDetailsHeader from "../../components/jobs/JobDetailsHeader";
import JobDescription from "../../components/jobs/JobDescription";
import JobRequirements from "../../components/jobs/JobRequirements";
import JobActions from "../../components/jobs/JobActions";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await jobService.getJobById(id);
        setJob(data);
      } catch (err) {
        setError("Failed to load job details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-gray-500">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Job Not Found
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
          {error || "The job you are looking for does not exist."}
        </p>

        <Link
          to="/jobs"
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl space-y-5 sm:space-y-6">
      <JobDetailsHeader job={job} />

      <JobDescription description={job.description} />

      <JobRequirements
        requirements={job.requirements}
        skills={job.skills}
      />

      <JobActions jobId={job.id} />
    </div>
  );
};

export default JobDetails;
