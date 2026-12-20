
import { Link } from "react-router-dom";

const statusStyles = {
  Saved:
    "bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300",

  Applied:
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",

  Screening:
    "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400",

  Interview:
    "bg-yellow-50 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400",

  Offer:
    "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-400",

  Rejected:
    "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400",

  Closed:
    "bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300",
};

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function RecentApplications({ applications = [] }) {
  return (
    <section className="mt-6 min-w-0 rounded-2xl border border-light-border bg-light-surface p-4 shadow-sm transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:mt-8 sm:p-6">

      {/* Section Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-light-text dark:text-dark-text sm:text-xl">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
            Keep track of your latest job applications.
          </p>
        </div>

        <Link
          to="/applications"
          className="shrink-0 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          View All →
        </Link>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {applications.map((application) => (
          <article
            key={application.id}
            className="rounded-xl border border-light-border bg-light-elevated p-4 transition-colors duration-300 dark:border-dark-border dark:bg-dark-elevated"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-semibold text-light-text dark:text-dark-text">
                  {application.title}
                </h3>

                <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
                  {application.company}
                </p>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[application.status] ||
                  "bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300"
                }`}
              >
                {application.status}
              </span>
            </div>

            <p className="mt-3 text-xs text-light-faint dark:text-dark-faint">
              Applied: {formatDate(application.date)}
            </p>
          </article>
        ))}

        {applications.length === 0 && (
          <p className="py-8 text-center text-sm text-light-muted dark:text-dark-muted">
            No applications found.
          </p>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-light-border text-light-muted dark:border-dark-border dark:text-dark-muted">
              <th scope="col" className="px-4 py-3 font-medium">
                Job Title
              </th>

              <th scope="col" className="px-4 py-3 font-medium">
                Company
              </th>

              <th scope="col" className="px-4 py-3 font-medium">
                Date Applied
              </th>

              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-light-border dark:divide-dark-border">
            {applications.map((application) => (
              <tr
                key={application.id}
                className="transition-colors hover:bg-light-hover dark:hover:bg-dark-hover"
              >
                <td className="px-4 py-4 font-semibold text-light-text dark:text-dark-text">
                  {application.title}
                </td>

                <td className="px-4 py-4 text-light-muted dark:text-dark-muted">
                  {application.company}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-light-muted dark:text-dark-muted">
                  {formatDate(application.date)}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[application.status] ||
                      "bg-gray-100 text-gray-700 dark:bg-gray-500/15 dark:text-gray-300"
                    }`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}

            {applications.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-10 text-center text-light-muted dark:text-dark-muted"
                >
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
