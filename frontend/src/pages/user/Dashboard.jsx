import { useState } from "react";

import StatCard from "../../components/dashboard/StatCard";
import ApplicationsChart from "../../components/dashboard/ApplicationsChart";
import RecentApplications from "../../components/dashboard/RecentApplications";

export default function Dashboard() {
  const [stats] = useState({
    total: 16,
    interviews: 6,
    offers: 2,
    rejected: 3,
  });

  const [recentApplications] = useState([
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Tech Company",
      date: "Oct 20, 2026",
      status: "Applied",
    },
    {
      id: 2,
      title: "React Developer",
      company: "Digital Solutions",
      date: "Oct 18, 2026",
      status: "Interview",
    },
    {
      id: 3,
      title: "Software Engineer Intern",
      company: "Innovation Labs",
      date: "Oct 15, 2026",
      status: "Offer",
    },
  ]);

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl space-y-6 sm:space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Welcome to DevTrack 👋
        </h1>

        <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
          Track your job applications and monitor your career progress.
        </p>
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
          percentage={100}
        />

        <StatCard
          title="Interviews"
          value={stats.interviews}
          description="Interview opportunities"
          icon="🎯"
          color="yellow"
          percentage={37.5}
        />

        <StatCard
          title="Offers Received"
          value={stats.offers}
          description="Job offers received"
          icon="🏆"
          color="green"
          percentage={12.5}
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          description="Applications declined"
          icon="📉"
          color="red"
          percentage={18.75}
        />
      </section>

      {/* Applications Chart */}
      <section className="min-w-0 w-full">
        <ApplicationsChart />
      </section>

      {/* Recent Applications */}
      <section className="min-w-0 w-full">
        <RecentApplications applications={recentApplications} />
      </section>
    </div>
  );
}
