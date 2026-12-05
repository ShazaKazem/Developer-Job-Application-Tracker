
const JobDetailsHeader = ({ job }) => {
  return (
    <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h1 className="break-words text-xl font-bold text-gray-900 sm:text-2xl">
            {job.title}
          </h1>

          <p className="mt-2 break-words text-sm font-medium text-gray-600 sm:text-base">
            {job.company}
          </p>
        </div>

        <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600">
          {job.type}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-sm text-gray-500">
        <span>📍 {job.location}</span>
        <span>💼 {job.experience}</span>
      </div>
    </section>
  );
};

export default JobDetailsHeader;
