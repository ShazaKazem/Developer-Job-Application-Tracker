function colorFor(stage = "") {
  const s = stage.toLowerCase();
  if (s.includes("offer")) return "bg-green-100 text-green-800";
  if (s.includes("reject") || s.includes("closed")) return "bg-red-100 text-red-800";
  if (s.includes("interview") || s.includes("screen")) return "bg-yellow-100 text-yellow-900";
  if (s.includes("appl")) return "bg-blue-100 text-blue-800";
  return "bg-slate-100 text-slate-700";
}

export default function StatusBadge({ stage }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colorFor(stage)}`}>
      {stage}
    </span>
  );
}