
const JobDescription = ({ description }) => {
  return (
    <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-bold text-gray-900">
        Job Description
      </h2>

      <p className="mt-4 break-words text-sm leading-7 text-gray-600">
        {description}
      </p>
    </section>
  );
};

export default JobDescription;
