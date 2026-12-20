import api from "./api";

const BASE = "/applications";

/** Get all applications that belong to one user. */
export const getApplications = (userId, config = {}) =>
  api.get(BASE, { params: { userId }, ...config }).then((res) => res.data);

/** Get one application by id. */
export const getApplicationById = (id, config = {}) =>
  api.get(`${BASE}/${id}`, config).then((res) => res.data);

/** Create a new application (POST). */
export const createApplication = (data) =>
  api.post(BASE, data).then((res) => res.data);

/** Update an application (PATCH). */
export const updateApplication = (id, data) =>
  api.patch(`${BASE}/${id}`, data).then((res) => res.data);

/** Delete an application (DELETE). */
export const deleteApplication = (id) =>
  api.delete(`${BASE}/${id}`).then((res) => res.data);

/** api.js already writes a friendly message into err.message. */
export const getErrorMessage = (err) => err?.message || "Something went wrong.";