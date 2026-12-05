import { Link } from "react-router-dom";

const JobCard = ({ job, onSave, isSaved }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>

          <p className="mt-1 text-sm text-gray-500">{job.company}</p>
        </div>

        <button
          onClick={() => onSave(job.id)}
          className={`rounded-lg px-3 py-2 text-sm font-medium ${
            isSaved
              ? "bg-indigo-100 text-indigo-700"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {isSaved ? "Saved" : "Save Job"}
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
          {job.location}
        </span>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600">
          {job.type}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-gray-600">{job.description}</p>
      <div className="mt-5 border-t border-gray-100 pt-4">
        <Link
          to={`/jobs/${job.id}`}
          className="inline-block text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
