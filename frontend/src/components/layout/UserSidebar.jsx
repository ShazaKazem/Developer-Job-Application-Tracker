import { NavLink, useNavigate } from "react-router-dom";

const navigationLinks = [
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "Find Jobs", path: "/jobs", icon: "💼" },
  { name: "My Applications", path: "/applications", icon: "📋" },
  { name: "Saved Jobs", path: "/saved-jobs", icon: "🔖" },
  { name: "Settings", path: "/settings", icon: "⚙️" },
];

export default function UserSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const savedTheme = localStorage.getItem("devtrack_theme");

    localStorage.clear();

    if (savedTheme) {
      localStorage.setItem("devtrack_theme", savedTheme);
    }

    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-light-border bg-light-surface p-5 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface md:flex">
        {/* Logo */}
        <NavLink
          to="/"
          className="mb-8 flex items-center gap-3 text-xl font-bold text-light-text dark:text-dark-text"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white">
            D
          </span>
          DevTrack
        </NavLink>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex flex-col gap-2">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-indigo-600 font-semibold text-white shadow-sm"
                    : "font-medium text-light-muted hover:bg-light-hover hover:text-light-text dark:text-dark-muted dark:hover:bg-dark-hover dark:hover:text-dark-text"
                }`
              }
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="mt-auto border-t border-light-border pt-4 dark:border-dark-border">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            <span aria-hidden="true">🚪</span>
            Logout
          </button>

          <p className="mt-4 text-xs text-light-faint dark:text-dark-faint">
            © 2026 DevTrack
          </p>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="w-full min-w-0 border-b border-light-border bg-light-surface p-3 transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface md:hidden">
        {/* Mobile Header */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <NavLink
            to="/"
            className="flex min-w-0 items-center gap-2 text-lg font-bold text-light-text dark:text-dark-text"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-600 text-white">
              D
            </span>
            DevTrack
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            Logout
          </button>
        </div>

        {/* Mobile Links */}
        <nav
          aria-label="Mobile navigation"
          className="grid w-full grid-cols-3 gap-2"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-3 text-center text-xs transition-colors ${
                  isActive
                    ? "bg-indigo-600 font-semibold text-white"
                    : "bg-light-elevated text-light-muted hover:bg-light-hover dark:bg-dark-elevated dark:text-dark-muted dark:hover:bg-dark-hover"
                }`
              }
            >
              <span aria-hidden="true" className="text-lg">
                {link.icon}
              </span>

              <span className="break-words">{link.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}
