import api from "./axios";

export const upsertAvailability = (data) => {
    return api.post("/availability", data);
};

export const getMyAvailability = (params) => {
    return api.get("/availability/mine", { params });
};

export const getWorkerAvailability = (id, params) => {
    return api.get(`/availability/worker/${id}`, { params });
};
