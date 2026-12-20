
import api from "./api.js";

const savedJobService = {
  // Get saved jobs for a user
  getUserSavedJobs: async (userId) => {
    const response = await api.get("/savedJobs", {
      params: { userId },
    });

    return response.data;
  },

  // Save a job without duplicates
  saveJob: async (userId, jobId) => {
    const existingJobs = await api.get("/savedJobs", {
      params: {
        userId,
        jobId: String(jobId),
      },
    });

    if (existingJobs.data.length > 0) {
      return existingJobs.data[0];
    }

    const response = await api.post("/savedJobs", {
      userId,
      jobId: String(jobId),
      savedAt: new Date().toISOString(),
    });

    return response.data;
  },

  // Remove a saved job
  removeSavedJob: async (savedJobId) => {
    const response = await api.delete(`/savedJobs/${savedJobId}`);
    return response.data;
  },
};

export default savedJobService;
