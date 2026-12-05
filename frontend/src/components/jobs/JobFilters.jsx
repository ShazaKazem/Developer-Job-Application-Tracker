
const JobFilter = ({ filters, onFilterChange }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
      {/* Location */}
      <div className="min-w-0">
        <label
          htmlFor="location"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Location
        </label>

        <select
          id="location"
          name="location"
          value={filters.location}
          onChange={handleChange}
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Locations</option>
          <option value="Cairo">Cairo</option>
          <option value="Giza">Giza</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {/* Job Type */}
      <div className="min-w-0">
        <label
          htmlFor="type"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Job Type
        </label>

        <select
          id="type"
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      {/* Experience */}
      <div className="min-w-0">
        <label
          htmlFor="experience"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Experience
        </label>

        <select
          id="experience"
          name="experience"
          value={filters.experience}
          onChange={handleChange}
          className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All Levels</option>
          <option value="Entry Level">Entry Level</option>
          <option value="Junior">Junior</option>
          <option value="Mid Level">Mid Level</option>
          <option value="Senior">Senior</option>
        </select>
      </div>
    </div>
  );
};

export default JobFilter;
