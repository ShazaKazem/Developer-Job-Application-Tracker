import { useState } from "react";
import { Link } from "react-router-dom";
import {
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  STAGES,
  WORK_ARRANGEMENTS,
  emptyApplication,
} from "../../constants/applicationOptions";
import { isValidEmail, isValidUrl } from "../../utils/validators";

// Returns an object like { company: "Company name is required." }.
// An empty object means the form is valid.
function validate(values) {
  const errors = {};

  if (!values.company.trim()) errors.company = "Company name is required.";
  if (!values.jobTitle.trim()) errors.jobTitle = "Job title is required.";
  if (values.jobUrl.trim() && !isValidUrl(values.jobUrl)) {
    errors.jobUrl = "Enter a valid link starting with http:// or https://";
  }
  if (!values.applicationDate) errors.applicationDate = "Application date is required.";
  if (!values.stage) errors.stage = "Please select the current stage.";
  if (
    values.followUpDate &&
    values.applicationDate &&
    values.followUpDate < values.applicationDate
  ) {
    errors.followUpDate = "Follow-up date can't be before the application date.";
  }
  if (values.contactEmail.trim() && !isValidEmail(values.contactEmail)) {
    errors.contactEmail = "Enter a valid email address.";
  }

  return errors;
}

const controlClass = (hasError) =>
  `w-full resize-y rounded-lg border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:ring-4 ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
      : "border-slate-200 focus:border-indigo-600 focus:ring-indigo-100"
  }`;

const secondaryButton =
  "rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

function SectionCard({ number, title, description, badgeClass, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
        <div
          aria-hidden="true"
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-semibold ${badgeClass}`}
        >
          {number}
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-2 sm:px-7">{children}</div>
    </section>
  );
}

function Field({ id, label, required = false, error, hint, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}{" "}
        {required && (
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Reusable form for adding AND editing an application.
 *
 * Props
 *  - initialValues: object with any application fields (empty for "Add",
 *                   the saved item for "Edit")
 *  - onSubmit(values): called only when the form is valid
 *  - submitLabel: text of the save button
 *  - cancelTo: where the Cancel link goes
 */
export default function ApplicationForm({
  initialValues = {},
  onSubmit,
  submitLabel = "Save Application",
  cancelTo = "/applications",
}) {
  const [values, setValues] = useState({ ...emptyApplication, ...initialValues });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Remove the error of the field the user is fixing.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // Trim the text fields before handing the data to the page.
    const cleaned = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ]),
    );
    onSubmit(cleaned);
  }

  function handleClear() {
    setValues({ ...emptyApplication, ...initialValues });
    setErrors({});
  }

  // Props every control shares (id, value, change handler, ARIA, styling).
  function fieldProps(name, hasHint = false) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      "aria-invalid": errors[name] ? "true" : "false",
      "aria-describedby": errors[name]
        ? `${name}-error`
        : hasHint
          ? `${name}-hint`
          : undefined,
      className: controlClass(Boolean(errors[name])),
    };
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <SectionCard
        number="01"
        title="Job Information"
        description="Start with the company and position you're applying for."
        badgeClass="bg-indigo-50 text-indigo-600"
      >
        <Field id="company" label="Company Name" required error={errors.company}>
          <input type="text" placeholder="e.g. Google" aria-required="true" {...fieldProps("company")} />
        </Field>

        <Field id="jobTitle" label="Job Title" required error={errors.jobTitle}>
          <input
            type="text"
            placeholder="e.g. Frontend Developer"
            aria-required="true"
            {...fieldProps("jobTitle")}
          />
        </Field>

        <Field
          id="jobUrl"
          label="Job Posting URL"
          error={errors.jobUrl}
          hint="Save the job link so you can find the posting later."
          className="sm:col-span-2"
        >
          <input
            type="url"
            placeholder="https://company.com/careers/job"
            {...fieldProps("jobUrl", true)}
          />
        </Field>

        <Field id="employmentType" label="Employment Type">
          <select {...fieldProps("employmentType")}>
            <option value="">Select employment type</option>
            {EMPLOYMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field id="workArrangement" label="Work Arrangement">
          <select {...fieldProps("workArrangement")}>
            <option value="">Select arrangement</option>
            {WORK_ARRANGEMENTS.map((arrangement) => (
              <option key={arrangement} value={arrangement}>
                {arrangement}
              </option>
            ))}
          </select>
        </Field>
      </SectionCard>

      <SectionCard
        number="02"
        title="Application Details"
        description="Track when you applied and where you are in the process."
        badgeClass="bg-blue-50 text-blue-600"
      >
        <Field id="applicationDate" label="Application Date" required error={errors.applicationDate}>
          <input type="date" aria-required="true" {...fieldProps("applicationDate")} />
        </Field>

        <Field id="stage" label="Current Stage" required error={errors.stage}>
          <select aria-required="true" {...fieldProps("stage")}>
            <option value="">Select current stage</option>
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </Field>

        <Field id="experienceLevel" label="Experience Level">
          <select {...fieldProps("experienceLevel")}>
            <option value="">Select experience level</option>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="followUpDate"
          label="Next Follow-up Date"
          error={errors.followUpDate}
          hint="Set a reminder to follow up with the company."
        >
          <input type="date" {...fieldProps("followUpDate", true)} />
        </Field>
      </SectionCard>

      <SectionCard
        number="03"
        title="Contact & Notes"
        description="Keep important contact details and your personal notes in one place."
        badgeClass="bg-emerald-50 text-emerald-600"
      >
        <Field id="contactName" label="Contact Name">
          <input type="text" placeholder="e.g. Hiring Manager" {...fieldProps("contactName")} />
        </Field>

        <Field id="contactEmail" label="Contact Email" error={errors.contactEmail}>
          <input type="email" placeholder="name@company.com" {...fieldProps("contactEmail")} />
        </Field>

        <Field id="interviewNotes" label="Interview Notes" className="sm:col-span-2">
          <textarea
            rows={3}
            placeholder="Interview schedule, preparation topics, or questions to ask..."
            {...fieldProps("interviewNotes")}
          />
        </Field>

        <Field id="personalNotes" label="Personal Notes" className="sm:col-span-2">
          <textarea
            rows={4}
            placeholder="Add any details you want to remember about this opportunity..."
            {...fieldProps("personalNotes")}
          />
        </Field>
      </SectionCard>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          <span className="text-red-600" aria-hidden="true">
            *
          </span>{" "}
          Required fields
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={handleClear} className={secondaryButton}>
            Clear Form
          </button>
          <Link to={cancelTo} className={`${secondaryButton} text-center`}>
            Cancel
          </Link>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {submitLabel} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </form>
  );
}
