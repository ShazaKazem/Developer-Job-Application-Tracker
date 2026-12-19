
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import {
  changeUserPassword,
  deleteUser,
} from "../../services/authService";

const defaultPreferences = {
  emailNotifications: true,
  interviewReminders: true,
  followupReminders: false,
  jobType: "Full-time",
  workMode: "Remote",
  location: "Cairo, Egypt",
};

function Field({ label, id, ...props }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

function ToggleRow({ id, title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0">
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-slate-800">
          {title}
        </label>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-5 shrink-0 rounded accent-blue-700"
      />
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const { user, refreshUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [account, setAccount] = useState({
    name: user?.name || "Developer",
    email: user?.email || "",
    career: user?.career || "Computer Science Student",
  });

  const [preferences, setPreferences] = useState(() => ({
    ...defaultPreferences,
    ...(user?.preferences || {}),
  }));

  const [saved, setSaved] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    document.title = "Settings | DevTrack";
  }, []);

  useEffect(() => {
    if (user) {
      setAccount({
        name: user.name || "Developer",
        email: user.email || "",
        career: user.career || "Computer Science Student",
      });

      setPreferences({
        ...defaultPreferences,
        ...(user.preferences || {}),
      });
    }
  }, [user]);

  const saveAccount = async (event) => {
    event.preventDefault();
    setSaved("");

    try {
      await refreshUser({
        name: account.name.trim(),
        email: account.email.trim().toLowerCase(),
        career: account.career,
      });

      setSaved("Account information saved successfully.");
    } catch (error) {
      setSaved(error.message || "Unable to save account information.");
    }
  };

  const savePreferences = async (event) => {
    event.preventDefault();
    setSaved("");

    try {
      await refreshUser({ preferences });
      setSaved("Your preferences have been saved.");
    } catch (error) {
      setSaved(error.message || "Unable to save preferences.");
    }
  };

  const updatePreference = (event) => {
    setPreferences((current) => ({
      ...current,
      [event.target.name]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    }));
  };

  const changePassword = async (event) => {
    event.preventDefault();
    setPasswordError("");
    setSaved("");

    if (passwords.next.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.next !== passwords.confirm) {
      setPasswordError("New passwords do not match.");
      return;
    }

    try {
      await changeUserPassword(
        user.id,
        passwords.current,
        passwords.next
      );

      setPasswords({
        current: "",
        next: "",
        confirm: "",
      });

      setShowPasswordForm(false);
      setSaved("Password updated successfully.");
    } catch (error) {
      setPasswordError(error.message || "Unable to update password.");
    }
  };

  const deleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this demo account? This cannot be undone."
      )
    ) {
      return;
    }

    try {
      await deleteUser(user.id);
      logout();

      localStorage.removeItem("devtrack_preferences");
      localStorage.removeItem("devtrack_profile");

      navigate("/register", { replace: true });
    } catch (error) {
      setSaved(error.message || "Unable to delete account.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 md:grid md:grid-cols-[250px_1fr]">
      <div className="fixed right-4 top-4 z-30">
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
        >
          {theme === "dark" ? "☀ Light mode" : "🌙 Dark mode"}
        </button>
      </div>

      <aside className="hidden min-h-screen flex-col bg-slate-950 p-5 text-white md:flex">
        <a
          href="/settings"
          className="mb-9 flex items-center gap-3 text-xl font-extrabold"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-blue-700">
            D
          </span>
          DevTrack
        </a>

        <nav
          aria-label="Workspace navigation"
          className="flex flex-col gap-2"
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>🏠</span>Home
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>📊</span>Dashboard
          </NavLink>

          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>💼</span>Find Job
          </NavLink>

          <NavLink
            to="/applications"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>📋</span>My Applications
          </NavLink>

          <NavLink
            to="/saved-jobs"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>🔖</span>Saved Jobs
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>⚙️</span>Settings
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 hover:bg-red-900"
          >
            <span>🚪</span>Log out
          </button>
        </nav>

        <p className="mt-auto border-t border-slate-800 pt-5 text-xs text-slate-400">
          © 2026 DevTrack
        </p>
      </aside>

      <main className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-8 sm:py-10 lg:px-12">
        <div className="mb-7 flex items-center justify-between md:hidden">
          <a
            href="/settings"
            className="flex items-center gap-2 font-extrabold text-slate-900"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-blue-700 text-white">
              D
            </span>
            DevTrack
          </a>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
          >
            Log out
          </button>
        </div>

        <header className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            My workspace
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-slate-600">
            Manage your account and tailor your job search experience.
          </p>
        </header>

        {saved && (
          <p
            role="status"
            className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800"
          >
            {saved}
          </p>
        )}

        <div className="space-y-6">
          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            aria-labelledby="account-title"
          >
            <div className="mb-6">
              <h2
                id="account-title"
                className="text-xl font-bold text-slate-900"
              >
                Account information
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Update your personal details.
              </p>
            </div>

            <form onSubmit={saveAccount}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="account-name"
                  label="Full name"
                  name="name"
                  autoComplete="name"
                  value={account.name}
                  onChange={(event) =>
                    setAccount((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  required
                  minLength={2}
                />

                <Field
                  id="account-email"
                  label="Email address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={account.email}
                  onChange={(event) =>
                    setAccount((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  required
                />

                <div>
                  <label
                    htmlFor="account-career"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Career status
                  </label>
                  <select
                    id="account-career"
                    value={account.career}
                    onChange={(event) =>
                      setAccount((current) => ({
                        ...current,
                        career: event.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900"
                  >
                    <option>Computer Science Student</option>
                    <option>Fresh Graduate</option>
                    <option>Junior Developer</option>
                    <option>Experienced Developer</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Save changes
              </button>
            </form>
          </section>

          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            aria-labelledby="notifications-title"
          >
            <h2
              id="notifications-title"
              className="text-xl font-bold text-slate-900"
            >
              Notifications
            </h2>
            <p className="mb-3 mt-1 text-sm text-slate-600">
              Choose the updates you want to receive.
            </p>

            <ToggleRow
              id="email-notify"
              title="Email notifications"
              description="Get important account updates."
              checked={preferences.emailNotifications}
              onChange={(event) =>
                updatePreference({
                  target: {
                    name: "emailNotifications",
                    type: "checkbox",
                    checked: event.target.checked,
                  },
                })
              }
            />

            <ToggleRow
              id="interview-notify"
              title="Interview reminders"
              description="Stay on top of upcoming interviews."
              checked={preferences.interviewReminders}
              onChange={(event) =>
                updatePreference({
                  target: {
                    name: "interviewReminders",
                    type: "checkbox",
                    checked: event.target.checked,
                  },
                })
              }
            />

            <ToggleRow
              id="followup-notify"
              title="Follow-up reminders"
              description="Remember to follow up with recruiters."
              checked={preferences.followupReminders}
              onChange={(event) =>
                updatePreference({
                  target: {
                    name: "followupReminders",
                    type: "checkbox",
                    checked: event.target.checked,
                  },
                })
              }
            />

            <button
              type="button"
              onClick={savePreferences}
              className="mt-3 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
            >
              Save notification settings
            </button>
          </section>

          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            aria-labelledby="jobs-title"
          >
            <h2
              id="jobs-title"
              className="text-xl font-bold text-slate-900"
            >
              Job preferences
            </h2>
            <p className="mb-5 mt-1 text-sm text-slate-600">
              Personalize the opportunities you want to see.
            </p>

            <form onSubmit={savePreferences}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="job-type"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Preferred job type
                  </label>
                  <select
                    id="job-type"
                    name="jobType"
                    value={preferences.jobType}
                    onChange={updatePreference}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
                  >
                    <option>Full-time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                    <option>Part-time</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="work-mode"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Preferred work mode
                  </label>
                  <select
                    id="work-mode"
                    name="workMode"
                    value={preferences.workMode}
                    onChange={updatePreference}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
                  >
                    <option>Remote</option>
                    <option>Hybrid</option>
                    <option>On-site</option>
                    <option>Any</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <Field
                    id="preferred-location"
                    label="Preferred location"
                    name="location"
                    value={preferences.location}
                    onChange={updatePreference}
                    placeholder="City or country"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                Save preferences
              </button>
            </form>
          </section>

          <section
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            aria-labelledby="security-title"
          >
            <h2
              id="security-title"
              className="text-xl font-bold text-slate-900"
            >
              Security & account
            </h2>
            <p className="mb-4 mt-1 text-sm text-slate-600">
              Manage your account access.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 py-4">
              <div>
                <h3 className="font-semibold text-slate-900">Password</h3>
                <p className="text-sm text-slate-600">
                  Keep your account secure.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPasswordForm((value) => !value)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-blue-900 hover:bg-blue-50"
              >
                {showPasswordForm ? "Cancel" : "Change password"}
              </button>
            </div>

            {showPasswordForm && (
              <form
                onSubmit={changePassword}
                className="grid gap-4 border-b border-slate-100 py-5 sm:grid-cols-3"
              >
                <Field
                  id="current-password"
                  label="Current password"
                  type="password"
                  value={passwords.current}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      current: event.target.value,
                    }))
                  }
                  required
                />

                <Field
                  id="new-password"
                  label="New password"
                  type="password"
                  value={passwords.next}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      next: event.target.value,
                    }))
                  }
                  required
                />

                <Field
                  id="confirm-new-password"
                  label="Confirm new password"
                  type="password"
                  value={passwords.confirm}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      confirm: event.target.value,
                    }))
                  }
                  required
                />

                <div className="sm:col-span-3">
                  {passwordError && (
                    <p role="alert" className="mb-3 text-sm text-red-600">
                      {passwordError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
                  >
                    Update password
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <h3 className="font-semibold text-red-700">Delete account</h3>
                <p className="text-sm text-slate-600">
                  Remove this demo account and its saved preferences.
                </p>
              </div>

              <button
                type="button"
                onClick={deleteAccount}
                className="rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                Delete account
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
