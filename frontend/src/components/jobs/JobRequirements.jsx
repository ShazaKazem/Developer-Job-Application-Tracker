
const JobRequirements = ({ requirements, skills }) => {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      {/* Requirements */}
      <h2 className="text-lg font-bold text-gray-900">
        Requirements
      </h2>

      <ul className="mt-4 space-y-3">
        {requirements.map((requirement, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-sm leading-6 text-gray-600"
          >
            <span className="mt-0.5 text-indigo-600">✓</span>
            {requirement}
          </li>
        ))}
      </ul>

      {/* Skills */}
      <h2 className="mt-7 text-lg font-bold text-gray-900">
        Required Skills
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="rounded-full bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-600"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default JobRequirements;
