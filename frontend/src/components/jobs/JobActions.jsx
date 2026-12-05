
import { useState } from "react";

const JobActions = ({ jobId }) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved((prev) => !prev);
  };

  const handleApply = () => {
    alert("Application submitted successfully!");
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-6 sm:flex-row">
      {/* Apply Button */}
      <button
        onClick={handleApply}
        className="flex-1 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Apply Now
      </button>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`flex-1 rounded-lg border px-5 py-3 text-sm font-semibold transition ${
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
