const JobFilter = ({ filters, onFilterChange }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };
  return (
    <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:grid-cols-3">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Location
        </label>
        <select
          name="location"
          value={filters.location}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          <option value="">All Locations</option>
          <option value="Cairo">Cairo</option>
          <option value="Giza">Giza</option>
          <option value="Remote">Remote</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Job Type
        </label>

        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Experience
        </label>

        <select
          name="experience"
          value={filters.experience}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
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
