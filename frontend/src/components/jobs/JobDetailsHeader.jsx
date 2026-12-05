const JobDetailsHeader = ({ job }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>

          <p className="mt-2 text-base font-medium text-gray-600">
            {job.company}
          </p>
        </div>

        <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600">
          {job.type}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-3 text-sm text-gray-500">
        <span>📍 {job.location}</span>
        <span>💼 {job.experience}</span>
      </div>
    </div>
  );
};

export default JobDetailsHeader;
