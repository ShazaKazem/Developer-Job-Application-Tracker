
import api from "./api.js";

const applicationService = {
  // Get all applications
  getAllApplications: async () => {
    const response = await api.get("/applications");
    return response.data;
  },

  // Get applications for a specific user
  getUserApplications: async (userId) => {
    const response = await api.get("/applications", {
      params: { userId },
    });
    return response.data;
  },

  // Get one application
  getApplicationById: async (id) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  // Add new application
  createApplication: async (applicationData) => {
    const response = await api.post("/applications", applicationData);
    return response.data;
  },

  // Update application
  updateApplication: async (id, applicationData) => {
    const response = await api.patch(
      `/applications/${id}`,
      applicationData
    );
    return response.data;
  },

  // Delete application
  deleteApplication: async (id) => {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  },
};

export default applicationService;
