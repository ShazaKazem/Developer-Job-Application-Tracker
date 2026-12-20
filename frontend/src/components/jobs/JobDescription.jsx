const JobDescription = ({ description }) => {
  return (
    <section className="min-w-0 rounded-xl border border-light-border bg-light-surface p-4 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:p-6">
      <h2 className="text-lg font-bold text-light-text dark:text-dark-text">
        Job Description
      </h2>

      <p className="mt-4 break-words text-sm leading-7 text-light-muted dark:text-dark-muted">
        {description}
      </p>
    </section>
  );
};

export default JobDescription;
