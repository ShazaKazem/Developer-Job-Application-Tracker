import { Link } from "react-router-dom";

const defaultApplications = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Tech Company",
    date: "Oct 20, 2026",
    status: "Applied",
  },
  {
    id: 2,
    title: "React Developer",
    company: "Digital Solutions",
    date: "Oct 18, 2026",
    status: "Interview",
  },
  {
    id: 3,
    title: "Software Engineer Intern",
    company: "Innovation Labs",
    date: "Oct 15, 2026",
    status: "Offer",
  },
];

const statusStyles = {
  Applied: "bg-blue-50 text-blue-700",
  Interview: "bg-yellow-50 text-yellow-700",
  Offer: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function RecentApplications({
  applications = defaultApplications,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Keep track of your latest job applications.
          </p>
        </div>

        <Link
          to="/applications"
          className="shrink-0 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
        >
          View All →
        </Link>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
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

          <tbody className="divide-y divide-gray-100">
            {applications.map((application) => (
              <tr key={application.id} className="transition hover:bg-gray-50">
                <td className="px-4 py-4 font-semibold text-gray-900">
                  {application.title}
                </td>

                <td className="px-4 py-4 text-gray-600">
                  {application.company}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                  {application.date}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[application.status] ||
                      "bg-gray-100 text-gray-700"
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
                  className="px-4 py-10 text-center text-gray-500"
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
