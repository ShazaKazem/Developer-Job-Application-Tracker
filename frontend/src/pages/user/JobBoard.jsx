import { useState } from "react";

import JobSearch from "../../components/jobs/JobSearch";
import JobFilter from "../../components/jobs/JobFilters";
import JobList from "../../components/jobs/JobList";
const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Cairo",
    type: "Full-time",
    experience: "Entry Level",
    description:
      "We are looking for a frontend developer with knowledge of HTML, CSS, JavaScript and React.",
  },
  {
    id: 2,
    title: "React Developer Intern",
    company: "Digital Agency",
    location: "Giza",
    type: "Internship",
    experience: "Entry Level",
    description:
      "Join our team as a React intern and gain practical experience building modern web applications.",
  },
  {
    id: 3,
    title: "Junior UI Developer",
    company: "Creative Studio",
    location: "Remote",
    type: "Part-time",
    experience: "Junior",
    description:
      "Help create responsive user interfaces using modern frontend technologies.",
  },
  {
    id: 4,
    title: "Frontend Engineer",
    company: "Global Tech",
    location: "Cairo",
    type: "Full-time",
    experience: "Mid Level",
    description:
      "Build and maintain scalable web applications using React and modern JavaScript.",
  },
];

const JobBoard = () => {
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    experience: "",
  });
  const [savedJobs, setSavedJobs] = useState([]);
  const handleSaveJob = (jobId) => {
    setSavedJobs((prevSavedJobs) =>
      prevSavedJobs.includes(jobId)
        ? prevSavedJobs.filter((id) => id !== jobId)
        : [...prevSavedJobs, jobId],
    );
  };
  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      job.company.toLowerCase().includes(searchValue.toLowerCase());

    const matchesLocation =
      !filters.location || job.location === filters.location;

    const matchesType = !filters.type || job.type === filters.type;

    const matchesExperience =
      !filters.experience || job.experience === filters.experience;

    return matchesSearch && matchesLocation && matchesType && matchesExperience;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find Your Next Job</h1>

        <p className="mt-1 text-sm text-gray-500">
          Discover opportunities that match your skills and career goals.
        </p>
      </div>
      <JobSearch searchValue={searchValue} onSearchChange={setSearchValue} />
      <JobFilter filters={filters} onFilterChange={setFilters} />
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Available Jobs</h2>

        <p className="mt-1 text-sm text-gray-500">
          {filteredJobs.length} jobs found
        </p>
      </div>

      <JobList
        jobs={filteredJobs}
        savedJobs={savedJobs}
        onSave={handleSaveJob}
      />
    </div>
  );
};

export default JobBoard;
