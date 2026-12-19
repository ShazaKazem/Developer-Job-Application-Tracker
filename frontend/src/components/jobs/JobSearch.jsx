
const JobSearch = ({ searchValue, onSearchChange }) => {
  return (
    <div className="relative w-full min-w-0">
      <span
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      >
        🔍
      </span>

      <input
        type="search"
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by job title or company..."
        aria-label="Search jobs by title or company"
        className="w-full min-w-0 rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-xs placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:placeholder:text-sm"
      />
    </div>
  );
};

export default JobSearch;
