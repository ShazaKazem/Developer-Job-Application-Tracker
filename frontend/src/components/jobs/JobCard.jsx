import { memo } from "react";
import { Link } from "react-router-dom";

const JobCard = memo(({ job, onSave, isSaved }) => {
  return (
    <article className="min-w-0 rounded-xl border border-light-border bg-light-surface p-4 shadow-sm transition duration-300 hover:shadow-md dark:border-dark-border dark:bg-dark-surface sm:p-5">
      {/* Job Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base font-semibold text-light-text dark:text-dark-text sm:text-lg">
            {job.title}
          </h3>

          <p className="mt-1 break-words text-sm text-light-muted dark:text-dark-muted">
            {job.company}
          </p>
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={() => onSave(job.id)}
          className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition duration-200 sm:text-sm ${
            isSaved
              ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300 dark:hover:bg-indigo-500/30"
              : "bg-light-elevated text-light-muted hover:bg-light-hover dark:bg-dark-elevated dark:text-dark-muted dark:hover:bg-dark-hover"
          }`}
        >
          {isSaved ? "Saved ✓" : "Save Job"}
        </button>
      </div>

      {/* Job Information */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-light-elevated px-3 py-1 text-xs text-light-muted dark:bg-dark-elevated dark:text-dark-muted">
          {job.location}
        </span>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
          {job.type}
        </span>

        <span className="rounded-full bg-light-elevated px-3 py-1 text-xs text-light-muted dark:bg-dark-elevated dark:text-dark-muted">
          {job.experience}
        </span>
      </div>

      {/* Job Description */}
      <p className="mt-4 break-words text-sm leading-6 text-light-muted dark:text-dark-muted">
        {job.description}
      </p>

      {/* View Details */}
      <div className="mt-5 border-t border-light-border pt-4 dark:border-dark-border">
        <Link
          to={`/jobs/${job.id}`}
          className="inline-block text-sm font-semibold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
});

JobCard.displayName = "JobCard";

export default JobCard;
