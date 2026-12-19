
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import ApplicationForm from "../../components/applications/ApplicationForm";
import applicationService from "../../services/applicationService";

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await applicationService.getApplicationById(id);
        setApplication(data);
      } catch (err) {
        setError("Failed to load application. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleSubmit = async (values) => {
    try {
      await applicationService.updateApplication(id, values);
      navigate("/applications");
    } catch (err) {
      setError("Failed to update application. Please try again.");
    }
  };

  if (loading) {
    return <p className="p-8 text-center text-slate-500">Loading application...</p>;
  }

  if (error && !application) {
    return (
      <div className="p-8 text-center">
        <p className="mb-4 text-red-600">{error}</p>
        <Link to="/applications" className="text-blue-700 hover:underline">
          Back to Applications
        </Link>
      </div>
    );
  }

  if (!application) return null;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
      <div className="mb-7">
        <Link
          to="/applications"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to My Applications
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
          Edit Application
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Update the details and progress of your job application.
        </p>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <ApplicationForm
        initialValues={application}
        onSubmit={handleSubmit}
        submitLabel="Update Application"
      />
    </div>
  );
}
