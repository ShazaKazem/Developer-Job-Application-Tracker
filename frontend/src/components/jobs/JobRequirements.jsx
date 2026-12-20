const JobRequirements = ({ requirements = [], skills = [] }) => {
  return (
    <section className="min-w-0 rounded-xl border border-light-border bg-light-surface p-4 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:p-6">
      {/* Requirements */}
      <h2 className="text-lg font-bold text-light-text dark:text-dark-text">
        Requirements
      </h2>

      <ul className="mt-4 space-y-3">
        {requirements.map((requirement, index) => (
          <li
            key={index}
            className="flex min-w-0 items-start gap-3 text-sm leading-6 text-light-muted dark:text-dark-muted"
          >
            <span className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400">
              ✓
            </span>

            <span className="min-w-0 break-words">{requirement}</span>
          </li>
        ))}
      </ul>

      {/* Skills */}
      <h2 className="mt-7 text-lg font-bold text-light-text dark:text-dark-text">
        Required Skills
      </h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="max-w-full break-words rounded-full bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default JobRequirements;
