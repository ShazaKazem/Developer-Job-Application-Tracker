const colors = {
  indigo: {
    icon: "bg-indigo-50",
    bar: "bg-indigo-500",
    text: "text-indigo-600",
  },
  yellow: {
    icon: "bg-yellow-50",
    bar: "bg-yellow-400",
    text: "text-yellow-600",
  },
  green: {
    icon: "bg-green-50",
    bar: "bg-green-500",
    text: "text-green-600",
  },
  red: {
    icon: "bg-red-50",
    bar: "bg-red-400",
    text: "text-red-600",
  },
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "indigo",
  percentage,
}) {
  const selectedColor = colors[color] || colors.indigo;
  return (
    <article className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <span
          aria-hidden="true"
          className={`grid size-10 shrink-0 place-items-center rounded-xl text-xl ${selectedColor.icon}`}
        >
          {icon}
        </span>
      </div>
      <h2 className="mt-4 text-3xl font-bold text-gray-900">{value}</h2>

      <p className="mt-1 text-sm text-gray-500">{description}</p>
      {percentage !== undefined && (
        <>
          <div
            className="mt-5 h-2 w-full overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} percentage`}
          >
            <div
              className={`h-full rounded-full transition-all ${selectedColor.bar}`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className={`mt-2 text-xs font-medium ${selectedColor.text}`}>
            {percentage}% of total applications
          </p>
        </>
      )}
    </article>
  );
}
