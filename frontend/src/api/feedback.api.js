import api from "./axios";

export const createFeedback = (data) => {
    return api.post("/feedbacks", data);
};

export const getWorkerFeedbacks = (workerId) => {
    return api.get(`/feedbacks/worker/${workerId}`);
};
