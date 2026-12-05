// Shared lists + storage key for job applications.
// Share this file with the team so the form, Kanban board, StatusBadge and
// dashboard charts all use exactly the same values.

export const APPLICATIONS_STORAGE_KEY = "devtrack_applications";

export const STAGES = [
  "Saved",
  "Applied",
  "Screening",
  "Interview",
  "Offer",
  "Rejected",
  "Closed",
];

export const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];
export const WORK_ARRANGEMENTS = ["Remote", "Hybrid", "On-site"];
export const EXPERIENCE_LEVELS = ["Internship", "Entry-level", "Junior", "Mid-level", "Senior"];

// The shape of one application. The Kanban card, the dashboard and the
// service layer should all read these same keys.
export const emptyApplication = {
  company: "",
  jobTitle: "",
  jobUrl: "",
  employmentType: "",
  workArrangement: "",
  applicationDate: "",
  stage: "",
  experienceLevel: "",
  followUpDate: "",
  contactName: "",
  contactEmail: "",
  interviewNotes: "",
  personalNotes: "",
};
