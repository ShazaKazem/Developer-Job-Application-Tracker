
import { useState } from "react";

const JobActions = ({ jobId }) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved((prev) => !prev);
  };

  const handleApply = () => {
    alert(`Application for job ${jobId} submitted successfully!`);
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:p-6">
      {/* Apply Button */}
      <button
        type="button"
        onClick={handleApply}
        className="w-full flex-1 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
      >
        Apply Now
      </button>

      {/* Save Button */}
      <button
        type="button"
        onClick={handleSave}
        aria-pressed={isSaved}
        className={`w-full flex-1 rounded-lg border px-5 py-3 text-sm font-semibold transition sm:w-auto ${
          isSaved
            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        {isSaved ? "Saved ✓" : "Save Job"}
      </button>
    </div>
  );
};

export default JobActions;
