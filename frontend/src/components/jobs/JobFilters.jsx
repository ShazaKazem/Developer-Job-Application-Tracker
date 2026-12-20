const JobFilter = ({ filters, onFilterChange }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const selectClass =
    "w-full min-w-0 rounded-lg border border-light-border bg-light-surface px-3 py-3 text-sm text-light-text outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-dark-border dark:bg-dark-input dark:text-dark-text dark:focus:ring-indigo-500/20";

  const labelClass =
    "mb-2 block text-sm font-medium text-light-muted dark:text-dark-muted";

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border border-light-border bg-light-surface p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4 dark:border-dark-border dark:bg-dark-surface">
      {/* Location */}
      <div className="min-w-0">
        <label htmlFor="location" className={labelClass}>
          Location
        </label>

        <select
          id="location"
          name="location"
          value={filters.location}
          onChange={handleChange}
          className={selectClass}
        >
          <option value="">All Locations</option>
          <option value="Cairo">Cairo</option>
          <option value="Giza">Giza</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {/* Job Type */}
      <div className="min-w-0">
        <label htmlFor="type" className={labelClass}>
          Job Type
        </label>

        <select
          id="type"
          name="type"
          value={filters.type}
          onChange={handleChange}
          className={selectClass}
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      {/* Experience */}
      <div className="min-w-0">
        <label htmlFor="experience" className={labelClass}>
          Experience
        </label>

        <select
          id="experience"
          name="experience"
          value={filters.experience}
          onChange={handleChange}
          className={selectClass}
        >
          <option value="">All Levels</option>
          <option value="Entry Level">Entry Level</option>
          <option value="Junior">Junior</option>
          <option value="Mid Level">Mid Level</option>
          <option value="Senior">Senior</option>
        </select>
      </div>

      {/* Sorting */}
      <div className="min-w-0">
        <label htmlFor="sortBy" className={labelClass}>
          Sort By
        </label>

        <select
          id="sortBy"
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
          className={selectClass}
        >
          <option value="az">Job Title: A - Z</option>
          <option value="za">Job Title: Z - A</option>
          <option value="company-az">Company: A - Z</option>
          <option value="company-za">Company: Z - A</option>
        </select>
      </div>
    </div>
  );
};

export default JobFilter;
