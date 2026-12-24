import axiosInstance from "../../../lib/axiosInstance.js";
// 1. Get all incidents with optional filters and pagination
export const getIncidents = async (params = {}) => {
  const response = await axiosInstance.get("/incidents", {
    params,
  });

  return response.data;
};

// 2. Get a single incident by MongoDB ID
export const getIncidentById = async (id) => {
  const response = await axiosInstance.get(`/incidents/${id}`);

  return response.data;
};

// 3. Get dashboard statistics
export const getIncidentStats = async () => {
  const response = await axiosInstance.get("/incidents/stats");

  return response.data;
};

// 4. Create a new incident
export const createIncident = async (incidentData) => {
  const response = await axiosInstance.post("/incidents", incidentData);

  return response.data;
};

// 5. Update an existing incident
export const updateIncident = async (id, incidentData) => {
  const response = await axiosInstance.put(`/incidents/${id}`, incidentData);

  return response.data;
};

// 6. Delete an incident
export const deleteIncident = async (id) => {
  const response = await axiosInstance.delete(`/incidents/${id}`);

  return response.data;
};
