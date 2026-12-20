import JobCard from "./JobCard";

const JobList = ({ jobs, savedJobs, onSave }) => {
  if (jobs.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-light-border bg-light-surface p-6 text-center transition-colors duration-300 sm:p-10 dark:border-dark-border dark:bg-dark-surface">
        <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">
          No Jobs Found
        </h3>

        <p className="mt-2 text-sm leading-6 text-light-muted dark:text-dark-muted">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isSaved={savedJobs.includes(String(job.id))}
          onSave={onSave}
        />
      ))}
    </div>
  );
};

export default JobList;
