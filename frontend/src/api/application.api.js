import api from "./axios";

export const getMissionApplications = (missionId) => {
  return api.get(`/missions/${missionId}/applications`);
};

export const updateApplicationStatus = (id, status) => {
  if (status === "ACCEPTED") return api.patch(`/applications/${id}/accept`);
  if (status === "REJECTED") return api.patch(`/applications/${id}/reject`);
  return api.patch(`/applications/${id}`, { status });
};

export const applyMission = (missionId) => {
  return api.post(`/missions/${missionId}/apply`);
};

export const getMyApplications = () => {
  return api.get("/worker/applications");
};

export const markApplicationAsCompleted = (id) => {
  return api.patch(`/applications/${id}/worker-complete`);
};

export const confirmApplicationCompletion = (id) => {
  return api.patch(`/applications/${id}/confirm-complete`);
};