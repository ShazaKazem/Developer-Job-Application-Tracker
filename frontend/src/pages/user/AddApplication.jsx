import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ApplicationForm from "../../components/applications/ApplicationForm";
import { APPLICATIONS_STORAGE_KEY } from "../../constants/applicationOptions";

// Read the saved applications (or an empty list if nothing is saved yet).
function readApplications() {
  try {
    const stored = JSON.parse(localStorage.getItem(APPLICATIONS_STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

const infoCards = [
  { title: "Job details", text: "Company and position", symbol: "▤", style: "bg-indigo-50 text-indigo-600" },
  { title: "Application status", text: "Stage and key dates", symbol: "◷", style: "bg-blue-50 text-blue-600" },
  { title: "Next steps", text: "Contacts and follow-ups", symbol: "✓", style: "bg-emerald-50 text-emerald-600" },
];

export default function AddApplication() {
  const navigate = useNavigate();
  const [saveError, setSaveError] = useState("");

  function handleSubmit(values) {
    try {
      const newApplication = {
        ...values,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      // Newest first. In Phase 4 replace these two lines with a call to
      // applicationService (POST to the mock API).
      const updated = [newApplication, ...readApplications()];
      localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      setSaveError("We couldn't save your application. Please try again.");
      return;
    }
    navigate("/applications");
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
      <div className="mb-7">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-2 text-sm text-slate-500">
            <li>
              <Link to="/dashboard" className="transition hover:text-indigo-600">
                Dashboard
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/applications" className="transition hover:text-indigo-600">
                My Applications
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-slate-700">
              Add Application
            </li>
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-indigo-600" />
              APPLICATION TRACKER
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Add New Application
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Keep your job search organized. Add the details of a new opportunity and track your
              progress.
            </p>
          </div>
          <Link
            to="/applications"
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 sm:self-auto"
          >
            <span aria-hidden="true">←</span> Back
          </Link>
        </div>
      </div>

      <ul className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {infoCards.map((card) => (
          <li
            key={card.title}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div
              aria-hidden="true"
              className={`flex size-10 items-center justify-center rounded-lg text-lg ${card.style}`}
            >
              {card.symbol}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{card.title}</p>
              <p className="text-xs text-slate-500">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {saveError && (
        <p
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {saveError}
        </p>
      )}

      <ApplicationForm onSubmit={handleSubmit} />
    </div>
  );
}
