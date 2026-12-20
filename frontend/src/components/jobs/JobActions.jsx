
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";
import { createApplication } from "../../services/applicationService";

const JobActions = ({ job }) => {
  const { user } = useAuth();

  const [isSaved, setIsSaved] = useState(false);
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    setIsSaved((prev) => !prev);
  };

  const handleApply = async () => {
    if (!user?.id) {
      setError("Please log in before applying for a job.");
      return;
    }

    try {
      setApplying(true);
      setError("");
      setSuccess("");

      const experienceMap = {
        "Entry Level": "Entry-level",
        "Mid Level": "Mid-level",
      };

      const applicationData = {
        userId: user.id,
        jobId: job.id,
        company: job.company,
        jobTitle: job.title,
        jobUrl: job.url || "",
        employmentType: job.type || "",
        workArrangement: job.location === "Remote" ? "Remote" : "",
        experienceLevel:
          experienceMap[job.experience] || job.experience || "",
        applicationDate: new Date().toISOString().split("T")[0],
        createdAt: new Date().toISOString(),
        stage: "Applied",
        followUpDate: "",
        contactName: "",
        contactEmail: "",
        interviewNotes: "",
        personalNotes: "",
      };

      await createApplication(applicationData);

      setSuccess("Your application has been submitted successfully!");
    } catch (err) {
      setError(
        err.message || "Failed to submit your application. Please try again."
      );
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:flex-wrap sm:p-6">
      {/* Apply Button */}
      <button
        type="button"
        onClick={handleApply}
        disabled={applying}
        className="w-full flex-1 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {applying ? "Applying..." : "Apply Now"}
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

      {/* Success Message */}
      {success && (
        <p
          role="status"
          className="w-full text-sm font-medium text-green-600"
        >
          {success}
        </p>
      )}

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="w-full text-sm font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default JobActions;
