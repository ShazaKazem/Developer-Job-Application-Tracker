import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useCurrentUser from "../../hooks/useCurrentUser";
import ApplicationForm from "../../components/applications/ApplicationForm";
import { APPLICATION_ROUTES } from "../../components/applications/constants";

export default function AddApplication() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const [params] = useSearchParams();

  // Job Details "Add to Tracker" can send ?company=..&title=..&jobUrl=..&jobId=..
  const initialValues = useMemo(() => {
    const values = {};
    if (params.get("company")) values.company = params.get("company");
    if (params.get("title")) values.jobTitle = params.get("title");
    if (params.get("jobUrl")) values.jobUrl = params.get("jobUrl");
    return values;
  }, [params]);

  const handleSubmit = (values) => {
    navigate(APPLICATION_ROUTES.list, {
      state: {
        action: {
          id: Date.now(),
          type: "create",
          payload: {
            ...values,
            userId: user.id,
            jobId: params.get("jobId") || null,
            createdAt: new Date().toISOString(),
          },
        },
      },
    });
  };

  return (
    <main className="mx-auto max-w-3xl p-4 sm:p-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Add Application</h1>
      <ApplicationForm
        initialValues={initialValues}
        submitLabel="Add Application"
        cancelTo={APPLICATION_ROUTES.list}
        onSubmit={handleSubmit}
      />
    </main>
  );
}