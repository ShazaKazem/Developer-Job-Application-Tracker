import { Link } from "react-router-dom";

export default function Navbar({ searchValue = "", onSearchChange }) {
  return (
    <header className="flex flex-col gap-4 border-b border-gray-200 bg-white p-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div className="flex min-w-0 flex-1 items-center">
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="🔍 Search jobs, applications..."
          aria-label="Search jobs and applications"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 lg:max-w-md"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <span
          aria-label="Notifications"
          role="img"
          className="shrink-0 rounded-xl border border-gray-200 bg-white p-3 text-xl"
        >
          🔔
        </span>

        <Link
          to="/applications/add"
          className="min-w-0 flex-1 rounded-xl bg-indigo-600 px-3 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-700 sm:flex-none sm:px-5"
        >
          + Add Application
        </Link>
        <Link
          to="/profile"
          className="rounded-xl border border-gray-200 px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-indigo-600 sm:px-4"
        >
          My Profile →
        </Link>
      </div>
    </header>
  );
}
