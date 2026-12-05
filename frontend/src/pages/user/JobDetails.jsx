import { useParams, Link } from "react-router-dom";

import jobsData from "../../data/jobsData";

import JobDetailsHeader from "../../components/jobs/JobDetailsHeader";
import JobDescription from "../../components/jobs/JobDescription";
import JobRequirements from "../../components/jobs/JobRequirements";
import JobActions from "../../components/jobs/JobActions";

const JobDetails = () => {
  const { id } = useParams();

  // Find selected job
  const job = jobsData.find((item) => item.id === Number(id));

  // Handle invalid job ID
  if (!job) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Job Not Found</h2>

        <p className="mt-2 text-sm text-gray-500">
          The job you are looking for does not exist.
        </p>

        <Link
          to="/jobs"
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <JobDetailsHeader job={job} />

      <JobDescription description={job.description} />

      <JobRequirements requirements={job.requirements} skills={job.skills} />

      <JobActions jobId={job.id} />
    </div>
  );
};

export default JobDetails;
