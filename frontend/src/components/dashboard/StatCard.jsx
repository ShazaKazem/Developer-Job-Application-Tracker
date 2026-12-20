const colors = {
  indigo: {
    icon: "bg-indigo-50 dark:bg-indigo-500/15",
    bar: "bg-indigo-500",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  yellow: {
    icon: "bg-yellow-50 dark:bg-yellow-500/15",
    bar: "bg-yellow-400",
    text: "text-yellow-600 dark:text-yellow-400",
  },
  green: {
    icon: "bg-green-50 dark:bg-green-500/15",
    bar: "bg-green-500",
    text: "text-green-600 dark:text-green-400",
  },
  red: {
    icon: "bg-red-50 dark:bg-red-500/15",
    bar: "bg-red-400",
    text: "text-red-600 dark:text-red-400",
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
    <article className="min-w-0 rounded-2xl border border-light-border bg-light-surface p-5 shadow-sm transition-colors duration-300 hover:shadow-md dark:border-dark-border dark:bg-dark-surface sm:p-6">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-light-muted dark:text-dark-muted">
          {title}
        </p>

        <span
          aria-hidden="true"
          className={`grid size-10 shrink-0 place-items-center rounded-xl text-xl ${selectedColor.icon}`}
        >
          {icon}
        </span>
      </div>

      {/* Value */}
      <h2 className="mt-4 text-3xl font-bold text-light-text dark:text-dark-text">
        {value}
      </h2>

      {/* Description */}
      <p className="mt-1 text-sm text-light-muted dark:text-dark-muted">
        {description}
      </p>

      {/* Progress Bar */}
      {percentage !== undefined && (
        <>
          <div
            className="mt-5 h-2 w-full overflow-hidden rounded-full bg-light-elevated dark:bg-dark-elevated"
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} percentage`}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${selectedColor.bar}`}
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
