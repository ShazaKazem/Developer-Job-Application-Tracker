
import { useEffect, useMemo, useState } from "react";

import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { getApplications } from "../../services/applicationService";

import StatCard from "../../components/dashboard/StatCard";
import ApplicationsChart from "../../components/dashboard/ApplicationsChart";
import RecentApplications from "../../components/dashboard/RecentApplications";

export default function Dashboard() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch applications belonging to the logged-in user
  useEffect(() => {
    let isMounted = true;

    async function fetchApplications() {
      try {
        setLoading(true);
        setError("");

        const data = await getApplications(user.id);

        if (isMounted) {
          setApplications(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "Failed to load applications. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (user?.id) {
      fetchApplications();
    } else {
      setApplications([]);
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  // Calculate dashboard statistics
  const stats = useMemo(() => ({
    total: applications.length,
    interviews: applications.filter(
      (app) => app.stage === "Interview"
    ).length,
    offers: applications.filter((app) => app.stage === "Offer").length,
    rejected: applications.filter(
      (app) => app.stage === "Rejected"
    ).length,
  }), [applications]);

  // Get the three most recent applications
  const recentApplications = useMemo(() => {
    return [...applications]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || a.applicationDate || 0);
        const dateB = new Date(b.createdAt || b.applicationDate || 0);

        return dateB - dateA;
      })
      .slice(0, 3)
      .map((app) => ({
        id: app.id,
        title: app.jobTitle,
        company: app.company,
        date: app.applicationDate,
        status: app.stage,
      }));
  }, [applications]);

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm font-medium text-light-muted dark:text-dark-muted">
          Loading dashboard...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30"
      >
        <p className="font-semibold text-red-700 dark:text-red-400">
          Failed to load dashboard
        </p>

        <p className="mt-2 text-sm text-red-600 dark:text-red-300">
          {error}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl space-y-6 bg-light-bg text-light-text transition-colors duration-300 dark:bg-dark-bg dark:text-dark-text sm:space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-light-text dark:text-dark-text sm:text-3xl">
            Welcome to DevTrack 👋
          </h1>

          <p className="mt-2 text-sm leading-6 text-light-muted dark:text-dark-muted sm:text-base">
            Track your job applications and monitor your career progress.
          </p>
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="flex w-fit items-center gap-2 rounded-lg border border-light-border bg-light-surface px-4 py-2 text-sm font-medium text-light-text shadow-sm transition-colors duration-300 hover:bg-light-hover dark:border-dark-border dark:bg-dark-surface dark:text-dark-text dark:hover:bg-dark-hover"
        >
          <span>{theme === "dark" ? "☀️" : "🌙"}</span>
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </section>

      {/* Statistics Cards */}
      <section
        aria-label="Application statistics"
        className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          title="Total Applications"
          value={stats.total}
          description="Applications submitted"
          icon="📋"
          color="indigo"
          percentage={stats.total > 0 ? 100 : 0}
        />

        <StatCard
          title="Interviews"
          value={stats.interviews}
          description="Interview opportunities"
          icon="🎯"
          color="yellow"
          percentage={
            stats.total > 0
              ? (stats.interviews / stats.total) * 100
              : 0
          }
        />

        <StatCard
          title="Offers Received"
          value={stats.offers}
          description="Job offers received"
          icon="🏆"
          color="green"
          percentage={
            stats.total > 0 ? (stats.offers / stats.total) * 100 : 0
          }
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          description="Applications declined"
          icon="📉"
          color="red"
          percentage={
            stats.total > 0
              ? (stats.rejected / stats.total) * 100
              : 0
          }
        />
      </section>

      {/* Empty State */}
      {applications.length === 0 ? (
        <section className="rounded-xl border border-dashed border-light-border bg-light-surface p-8 text-center transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface">
          <p className="text-lg font-semibold text-light-text dark:text-dark-text">
            No applications yet
          </p>

          <p className="mt-2 text-sm text-light-muted dark:text-dark-muted">
            Start tracking your job applications to see your progress here.
          </p>
        </section>
      ) : (
        <>
          {/* Applications Chart */}
          <section className="min-w-0 w-full">
            <ApplicationsChart applications={applications} />
          </section>

          {/* Recent Applications */}
          <section className="min-w-0 w-full">
            <RecentApplications applications={recentApplications} />
          </section>
        </>
      )}
    </div>
  );
}
