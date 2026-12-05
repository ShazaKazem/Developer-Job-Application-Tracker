
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const defaultData = [
  { status: "Applied", count: 5, color: "#6366f1" },
  { status: "Interviews", count: 6, color: "#facc15" },
  { status: "Offers", count: 2, color: "#22c55e" },
  { status: "Rejected", count: 3, color: "#f87171" },
];

export default function ApplicationsChart({ data = defaultData }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Applications Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Distribution of your job application statuses.
        </p>
      </div>
      {total > 0 ? (
        <div
          className="h-72 w-full"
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
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.status}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value, name) => [
                  value,
                  name,
                ]}
              />

              <Legend
                verticalAlign="bottom"
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex h-72 items-center justify-center text-sm text-gray-500">
          No application data available.
        </div>
      )}
      <div className="mt-2 border-t border-gray-100 pt-4 text-center">
        <p className="text-sm text-gray-500">
          Total Applications
        </p>

        <p className="mt-1 text-2xl font-bold text-gray-900">
          {total}
        </p>
      </div>

    </section>
  );
}
