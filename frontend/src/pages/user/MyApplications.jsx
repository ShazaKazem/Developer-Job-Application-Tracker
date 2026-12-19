
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import applicationService from "../../services/applicationService";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await applicationService.getAllApplications();
      setApplications(data);
    } catch (err) {
      setError("Failed to load applications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await applicationService.deleteApplication(id);

      setApplications((current) =>
        current.filter((application) => application.id !== id)
      );
    } catch (err) {
      setError("Failed to delete application. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500">
        Loading applications...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            My Applications
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track and manage your job applications.
          </p>
        </div>

        <Link
          to="/applications/add"
          className="rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-blue-800"
        >
          + Add Application
        </Link>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {applications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-800">
            No applications yet
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Start tracking your job search by adding your first application.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <div
              key={application.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {application.jobTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {application.company}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Applied: {application.applicationDate}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {application.stage}
                  </span>

                  <Link
                    to={`/applications/edit/${application.id}`}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(application.id)}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
