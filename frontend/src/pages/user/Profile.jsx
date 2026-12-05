import { useState } from "react";
import { isValidEmail, isValidPhone, isValidUrl } from "../../utils/validators";

const PROFILE_STORAGE_KEY = "devtrack_profile";
// Keys written by Login / Register / Settings. Name and email live there,
// so this page reads and updates them instead of keeping its own copy.
const CURRENT_USER_KEY = "devtrack_current_user";
const USERS_KEY = "devtrack_users";

// Sample data from the Phase 2 prototype, used only until the user is
// logged in / has saved their profile.
const defaultProfile = {
  fullName: "Samaa Khaled",
  email: "samaa@example.com",
  phone: "",
  location: "Cairo, Egypt",
  title: "Software Developer",
  bio: "Motivated software developer passionate about building useful applications, solving problems, and continuously learning new technologies.",
  portfolio: "",
  skills: ["HTML & CSS", "JavaScript", "React", "Git & GitHub", "Problem solving"],
  interests: ["Frontend development", "Software engineering", "Internships"],
};

const statusMessages = {
  saved: { text: "Profile saved.", style: "text-green-700" },
  invalid: { text: "Please fix the highlighted fields.", style: "text-red-600" },
  failed: { text: "We couldn't save your changes. Please try again.", style: "text-red-600" },
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadProfile() {
  const stored = readJson(PROFILE_STORAGE_KEY, {});
  const account = readJson(CURRENT_USER_KEY, null);
  return {
    ...defaultProfile,
    ...stored,
    // The logged-in account is the source of truth for name and email,
    // so edits made in Settings show up here.
    ...(account?.name && { fullName: account.name }),
    ...(account?.email && { email: account.email }),
  };
}

// Mirror a name/email change into the account records (same shape that
// Settings.jsx writes), so both pages always agree.
function syncAccount(name, email) {
  const account = readJson(CURRENT_USER_KEY, null);
  if (!account) return;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ ...account, name, email }));
  const users = readJson(USERS_KEY, []);
  const updatedUsers = users.map((user) =>
    user.email === account.email ? { ...user, name, email } : user,
  );
  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
}

// Emails that belong to OTHER accounts (lowercase), to block duplicates.
function getTakenEmails() {
  const account = readJson(CURRENT_USER_KEY, null);
  return readJson(USERS_KEY, [])
    .filter((user) => user.email !== account?.email)
    .map((user) => user.email.toLowerCase());
}

function getInitials(name) {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
  return letters || "?";
}

// Percentage of profile items that are filled in.
function getCompletion(profile) {
  const checks = [
    profile.fullName,
    profile.email,
    profile.phone,
    profile.location,
    profile.title,
    profile.bio,
    profile.portfolio,
  ].map((value) => value.trim() !== "");
  checks.push(profile.skills.length > 0, profile.interests.length > 0);

  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}

function validateProfile(profile, takenEmails = []) {
  const errors = {};

  if (!profile.fullName.trim()) errors.fullName = "Full name is required.";

  if (!profile.email.trim()) errors.email = "Email address is required.";
  else if (!isValidEmail(profile.email)) errors.email = "Enter a valid email address.";
  else if (takenEmails.includes(profile.email.trim().toLowerCase())) {
    errors.email = "This email is already used by another account.";
  }

  if (profile.phone.trim() && !isValidPhone(profile.phone)) {
    errors.phone = "Enter a valid phone number, e.g. +20 100 123 4567.";
  }

  if (profile.portfolio.trim() && !isValidUrl(profile.portfolio)) {
    errors.portfolio = "Enter a valid link starting with http:// or https://";
  }

  return errors;
}

const controlClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:ring-2 ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
      : "border-slate-200 focus:border-blue-700 focus:ring-blue-100"
  }`;

const cardClass = "rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8";

function TextField({ name, label, error, className = "", ...inputProps }) {
  const id = `profile-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={controlClass(Boolean(error))}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function InfoRow({ label, children }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <div className="mt-2 break-words text-sm font-medium text-slate-700">{children}</div>
    </div>
  );
}

// A list of tags the user can add to and remove from (skills, interests).
function TagEditor({ id, title, items, onChange, tagClass, placeholder }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function addItem() {
    const value = text.trim();
    if (!value) {
      setError("Type something to add first.");
      return;
    }
    if (items.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setError(`"${value}" is already in the list.`);
      return;
    }
    onChange([...items, value]);
    setText("");
    setError("");
  }

  function handleKeyDown(event) {
    // Enter adds the tag instead of submitting the whole profile form.
    if (event.key === "Enter") {
      event.preventDefault();
      addItem();
    }
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-bold text-slate-700">{title}</h3>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">Nothing added yet.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {items.map((item) => (
            <li
              key={item}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${tagClass}`}
            >
              {item}
              <button
                type="button"
                onClick={() => onChange(items.filter((current) => current !== item))}
                aria-label={`Remove ${item}`}
                className="rounded text-base leading-none transition hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Add to {title}
        </label>
        <input
          id={id}
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError("");
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          className={controlClass(Boolean(error))}
        />
        <button
          type="button"
          onClick={addItem}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Add
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Profile() {
  // `saved` is what is stored (and shown in the left card).
  // `draft` is what the user is currently editing in the form.
  const [saved, setSaved] = useState(loadProfile);
  const [draft, setDraft] = useState(saved);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | saved | invalid | failed

  const completion = getCompletion(saved);
  const message = statusMessages[status];

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus("idle");
  }

  function updateList(field, items) {
    setDraft((prev) => ({ ...prev, [field]: items }));
    setStatus("idle");
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Trim the text fields, then validate.
    const cleaned = Object.fromEntries(
      Object.entries(draft).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ]),
    );

    const found = validateProfile(cleaned, getTakenEmails());
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus("invalid");
      document.getElementById(`profile-${firstInvalid}`)?.focus();
      return;
    }

    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(cleaned));
      syncAccount(cleaned.fullName, cleaned.email);
    } catch {
      setStatus("failed");
      return;
    }
    setSaved(cleaned);
    setDraft(cleaned);
    setStatus("saved");
  }

  function handleReset() {
    setDraft(saved);
    setErrors({});
    setStatus("idle");
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="mb-8">
        <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800 sm:text-sm">
          YOUR ACCOUNT
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          My Profile
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          Keep your personal details, professional skills, and career goals organized in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Summary card: always shows the SAVED profile */}
        <aside className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="grid size-24 place-items-center rounded-full bg-blue-50 text-3xl font-extrabold text-blue-700 ring-4 ring-blue-50"
            >
              {getInitials(saved.fullName)}
            </div>
            <h2 className="mt-5 text-xl font-extrabold">{saved.fullName}</h2>
            <p className="mt-2 text-sm text-slate-500">{saved.title || "No title added"}</p>
            <p className="mt-2 text-sm text-slate-500">{saved.location || "No location added"}</p>
            <span className="mt-4 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-700">
              Open to opportunities
            </span>
          </div>

          <div className="my-7 border-t border-slate-100" />

          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold">Profile completion</h3>
            <span className="text-sm font-extrabold text-blue-700">{completion}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Profile completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completion}
            className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-blue-700 transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            Complete your profile to present your experience clearly to employers.
          </p>

          <div className="mt-6 space-y-5">
            <InfoRow label="Email address">{saved.email}</InfoRow>
            <InfoRow label="Phone number">{saved.phone || "Not provided"}</InfoRow>
            <InfoRow label="Portfolio">
              {saved.portfolio ? (
                <a
                  href={saved.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-800 underline hover:text-blue-900"
                >
                  {saved.portfolio}
                </a>
              ) : (
                "Not added yet"
              )}
            </InfoRow>
          </div>
        </aside>

        {/* One form for all three sections, saved together */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-2">
          <section className={cardClass} aria-labelledby="personal-heading">
            <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h2 id="personal-heading" className="text-xl font-extrabold">
                  Personal information
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Your basic details and contact information.
                </p>
              </div>
              <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800">
                Account details
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TextField
                name="fullName"
                label="Full name"
                type="text"
                autoComplete="name"
                value={draft.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />
              <TextField
                name="email"
                label="Email address"
                type="email"
                autoComplete="email"
                value={draft.email}
                onChange={handleChange}
                error={errors.email}
              />
              <TextField
                name="phone"
                label="Phone number"
                type="tel"
                autoComplete="tel"
                placeholder="+20 100 123 4567"
                value={draft.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <TextField
                name="location"
                label="Location"
                type="text"
                autoComplete="address-level2"
                value={draft.location}
                onChange={handleChange}
                error={errors.location}
              />
              <TextField
                name="title"
                label="Professional title"
                type="text"
                className="sm:col-span-2"
                value={draft.title}
                onChange={handleChange}
                error={errors.title}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="profile-bio" className="mb-2 block text-sm font-semibold text-slate-700">
                About me
              </label>
              <textarea
                id="profile-bio"
                name="bio"
                rows={4}
                value={draft.bio}
                onChange={handleChange}
                className={`${controlClass(false)} leading-7`}
              />
            </div>
          </section>

          <section className={cardClass} aria-labelledby="skills-heading">
            <div>
              <h2 id="skills-heading" className="text-xl font-extrabold">
                Skills &amp; expertise
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                A snapshot of your technical and professional strengths.
              </p>
            </div>

            <div className="mt-6">
              <TagEditor
                id="new-skill"
                title="Technical skills"
                items={draft.skills}
                onChange={(items) => updateList("skills", items)}
                tagClass="bg-blue-50 text-blue-800"
                placeholder="e.g. TypeScript"
              />
            </div>

            <div className="mt-6 border-t border-slate-100 pt-6">
              <TagEditor
                id="new-interest"
                title="Career interests"
                items={draft.interests}
                onChange={(items) => updateList("interests", items)}
                tagClass="bg-slate-100 text-slate-700"
                placeholder="e.g. Backend development"
              />
            </div>
          </section>

          <section className={cardClass} aria-labelledby="resume-heading">
            <h2 id="resume-heading" className="text-xl font-extrabold">
              Resume &amp; portfolio
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Keep your resume and portfolio links ready for your next opportunity.
            </p>

            <div className="mt-6 flex flex-col gap-4 rounded-xl border border-dashed border-blue-200 bg-blue-50/50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-sm"
                >
                  📄
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-800">Resume / CV</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    No resume has been added yet.
                  </p>
                </div>
              </div>
              <span className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-500">
                Not uploaded
              </span>
            </div>

            <TextField
              name="portfolio"
              label="Portfolio URL"
              type="url"
              className="mt-5"
              placeholder="https://your-portfolio.com"
              value={draft.portfolio}
              onChange={handleChange}
              error={errors.portfolio}
            />
          </section>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <p role="status" aria-live="polite" className={`text-sm font-semibold sm:mr-auto ${message?.style ?? ""}`}>
              {message?.text}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Reset
            </button>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Save changes <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
