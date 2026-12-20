import { Link } from "react-router-dom";

export default function Navbar({ searchValue = "", onSearchChange }) {
  return (
    <header className="flex w-full min-w-0 flex-col gap-4 border-b border-light-border bg-light-surface p-3 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      {/* Search */}
      <div className="w-full min-w-0 lg:max-w-md lg:flex-1">
        <input
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="🔍 Search jobs, applications..."
          aria-label="Search jobs and applications"
          className="w-full min-w-0 rounded-xl border border-light-border bg-light-elevated px-4 py-3 text-sm text-light-text outline-none transition placeholder:text-light-faint focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-dark-border dark:bg-dark-input dark:text-dark-text dark:placeholder:text-dark-faint dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
        />
      </div>

      {/* Actions */}
      <div className="grid w-full min-w-0 grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 sm:flex sm:flex-wrap sm:justify-end sm:gap-3 lg:w-auto">
        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="shrink-0 rounded-xl border border-light-border bg-light-surface p-3 text-xl transition hover:bg-light-hover dark:border-dark-border dark:bg-dark-elevated dark:hover:bg-dark-hover"
        >
          🔔
        </button>

        {/* Add Application */}
        <Link
          to="/addapplication"
          className="min-w-0 rounded-xl bg-indigo-600 px-2 py-3 text-center text-xs font-semibold text-white transition hover:bg-indigo-700 sm:px-5 sm:text-sm"
        >
          + Add Application
        </Link>

        {/* My Profile */}
        <Link
          to="/profile"
          className="min-w-0 rounded-xl border border-light-border bg-light-surface px-2 py-3 text-center text-xs font-medium text-light-text transition hover:bg-light-hover hover:text-indigo-600 dark:border-dark-border dark:bg-dark-surface dark:text-dark-text dark:hover:bg-dark-hover dark:hover:text-indigo-400 sm:px-4 sm:text-sm"
        >
          My Profile →
        </Link>
      </div>
    </header>
  );
}
