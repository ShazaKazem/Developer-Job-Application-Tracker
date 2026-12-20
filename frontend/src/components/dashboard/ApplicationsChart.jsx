import { useMemo } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { STAGES } from "../../constants/applicationOptions";

const COLORS = {
  Saved: "#94a3b8",
  Applied: "#6366f1",
  Screening: "#0ea5e9",
  Interview: "#facc15",
  Offer: "#22c55e",
  Rejected: "#f87171",
  Closed: "#64748b",
};

export default function ApplicationsChart({ applications = [] }) {
  // Calculate application counts only when applications change
  const data = useMemo(() => {
    const counts = applications.reduce((acc, app) => {
      acc[app.stage] = (acc[app.stage] || 0) + 1;
      return acc;
    }, {});

    return STAGES.map((stage) => ({
      status: stage,
      count: counts[stage] || 0,
      color: COLORS[stage],
    })).filter((item) => item.count > 0);
  }, [applications]);

  // Calculate total applications
  const total = useMemo(() => {
    return data.reduce((sum, item) => sum + item.count, 0);
  }, [data]);

  return (
    <section className="min-w-0 rounded-2xl border border-light-border bg-light-surface p-4 shadow-sm transition-colors duration-300 dark:border-dark-border dark:bg-dark-surface sm:p-6">
      {/* Chart Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-light-text dark:text-dark-text">
          Applications Overview
        </h2>

        <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
          Distribution of your job application statuses.
        </p>
      </div>

      {/* Chart */}
      {total > 0 ? (
        <div
          className="h-64 w-full min-w-0 sm:h-72"
          role="img"
          aria-label={`Applications overview: ${data
            .map((item) => `${item.status}: ${item.count}`)
            .join(", ")}`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="45%"
                innerRadius="38%"
                outerRadius="65%"
                paddingAngle={3}
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell key={entry.status} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: document.documentElement.classList.contains(
                    "dark",
                  )
                    ? "#1F1F1F"
                    : "#FFFFFF",
                  border: document.documentElement.classList.contains("dark")
                    ? "1px solid #313131"
                    : "1px solid #E2E8F0",
                  borderRadius: "10px",
                  color: document.documentElement.classList.contains("dark")
                    ? "#F9FAFB"
                    : "#0F172A",
                }}
                itemStyle={{
                  color: document.documentElement.classList.contains("dark")
                    ? "#F9FAFB"
                    : "#0F172A",
                }}
                labelStyle={{
                  color: document.documentElement.classList.contains("dark")
                    ? "#F9FAFB"
                    : "#0F172A",
                }}
              />

              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                wrapperStyle={{
                  fontSize: "12px",
                  paddingTop: "8px",
                  color: "var(--chart-text)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center text-sm text-light-muted dark:text-dark-muted">
          No application data available.
        </div>
      )}

      {/* Chart Footer */}
      <div className="mt-2 border-t border-light-border pt-4 text-center dark:border-dark-border">
        <p className="text-sm text-light-muted dark:text-dark-muted">
          Total Applications
        </p>

        <p className="mt-1 text-2xl font-bold text-light-text dark:text-dark-text">
          {total}
        </p>
      </div>
    </section>
  );
}
