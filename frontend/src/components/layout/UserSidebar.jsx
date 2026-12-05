
import { NavLink, useNavigate } from "react-router-dom";

const navigationLinks = [
  { name: "Home", path: "/", icon: "🏠" },
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "Find Jobs", path: "/jobs", icon: "💼" },
  { name: "My Applications", path: "/applications", icon: "📋" },
  { name: "Saved Jobs", path: "/saved-jobs", icon: "🔖" },
  { name: "Settings", path: "/settings", icon: "⚙️" },
];

export default function UserSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-gray-800 bg-black p-5 md:flex">
        <NavLink
          to="/"
          className="mb-8 flex items-center gap-3 text-xl font-bold text-white"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-600">
            D
          </span>
          DevTrack
        </NavLink>

        <nav aria-label="Main navigation" className="flex flex-col gap-2">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-indigo-600 font-semibold text-white"
                    : "font-medium text-gray-300 hover:bg-gray-800"
                }`
              }
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-gray-700 pt-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <span aria-hidden="true">🚪</span>
            Logout
          </button>

          <p className="mt-4 text-xs text-gray-400">© 2026 DevTrack</p>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="flex gap-2 overflow-x-auto border-b border-gray-200 bg-white p-3 md:hidden"
      >
        {navigationLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `shrink-0 rounded-lg px-3 py-2 text-sm transition ${
                isActive
                  ? "bg-indigo-600 font-semibold text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <span aria-hidden="true">{link.icon}</span> {link.name}
          </NavLink>
        ))}

        <button
          onClick={handleLogout}
          className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          🚪 Logout
        </button>
      </nav>
    </>
  );
}
