import JobCard from "./JobCard";

const JobList = ({ jobs, savedJobs, onSave }) => {
  if (jobs.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <h3 className="text-lg font-semibold text-gray-800">No Jobs Found</h3>

        <p className="mt-2 text-sm text-gray-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isSaved={savedJobs.includes(job.id)}
          onSave={onSave}
        />
      ))}
    </div>
  );
};

export default JobList;
