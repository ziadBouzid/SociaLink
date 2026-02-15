import api from "./axios";

export const getWorkersPending = () => {
  return api.get("/admin/workers");
};

export const approveWorker = (id) => {
  return api.patch(`/admin/workers/${id}/approve`);
};

export const rejectWorker = (id, reason) => {
  return api.patch(`/admin/workers/${id}/reject`, { reason });
};

export const getWorkerById = (id) => {
  return api.get(`/admin/workers/${id}`);
};

export const getAdminStats = () => {
  return api.get("/admin/stats");
};