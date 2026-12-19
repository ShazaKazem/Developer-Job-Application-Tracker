import { Link, useNavigate, useParams } from "react-router-dom";
import useCurrentUser from "../../hooks/useCurrentUser";
import useFetch from "../../hooks/useFetch";
import { getApplicationById, getErrorMessage } from "../../services/applicationService";
import ApplicationForm from "../../components/applications/ApplicationForm";
import { APPLICATION_ROUTES } from "../../components/applications/constants";

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useCurrentUser();

  const { data: application, loading, error, refetch } = useFetch(
    (signal) => getApplicationById(id, { signal }),
    [id]
  );

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl p-6" aria-busy="true">
        <div className="h-8 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 h-64 animate-pulse rounded-2xl bg-slate-200" />
      </main>
    );
  }

  const notFound =
    error?.response?.status === 404 ||
    (application && String(application.userId) !== String(user.id));

  if (notFound) {
    return (
      <main className="mx-auto max-w-3xl p-6 text-center">
        <h1 className="text-xl font-bold text-slate-900">Application not found</h1>
        <Link to={APPLICATION_ROUTES.list} className="mt-4 inline-block text-blue-700 underline">
          Back to My Applications
        </Link>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl p-6 text-center">
        <p role="alert" className="text-red-700">{getErrorMessage(error)}</p>
        <button
          type="button"
          onClick={refetch}
          className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
        >
          Retry
        </button>
      </main>
    );
  }

  const handleSubmit = (values) => {
    navigate(APPLICATION_ROUTES.list, {
      state: {
        action: { id: Date.now(), type: "update", appId: application.id, payload: values },
      },
    });
  };

  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit Application</h1>
      <ApplicationForm
        initialValues={application}
        submitLabel="Save Changes"
        cancelTo={APPLICATION_ROUTES.list}
        onSubmit={handleSubmit}
      />
    </main>
  );
}