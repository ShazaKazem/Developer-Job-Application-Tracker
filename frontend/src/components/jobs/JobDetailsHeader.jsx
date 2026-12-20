const JobDetailsHeader = ({ job }) => {
  return (
    <section className="min-w-0 rounded-xl border border-light-border bg-light-surface p-4 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h1 className="break-words text-xl font-bold text-light-text dark:text-dark-text sm:text-2xl">
            {job.title}
          </h1>

          <p className="mt-2 break-words text-sm font-medium text-light-muted dark:text-dark-muted sm:text-base">
            {job.company}
          </p>
        </div>

        <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
          {job.type}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-sm text-light-muted dark:text-dark-muted">
        <span>📍 {job.location}</span>
        <span>💼 {job.experience}</span>
      </div>
    </section>
  );
};

export default JobDetailsHeader;
