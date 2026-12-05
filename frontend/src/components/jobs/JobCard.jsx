import { Link } from "react-router-dom";

const JobCard = ({ job, onSave, isSaved }) => {
  return (
    <article className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5">
      {/* Job Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-base font-semibold text-gray-900 sm:text-lg">
            {job.title}
          </h3>

          <p className="mt-1 break-words text-sm text-gray-500">
            {job.company}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSave(job.id)}
          className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition sm:text-sm ${
            isSaved
              ? "bg-indigo-100 text-indigo-700"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {isSaved ? "Saved ✓" : "Save Job"}
        </button>
      </div>

      {/* Job Information */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
          {job.location}
        </span>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
          {job.type}
        </span>
      </div>

      {/* Job Description */}
      <p className="mt-4 break-words text-sm leading-6 text-gray-600">
        {job.description}
      </p>

      {/* View Details */}
      <div className="mt-5 border-t border-gray-100 pt-4">
        <Link
          to={`/jobs/${job.id}`}
          className="inline-block text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
};

export default JobCard;
