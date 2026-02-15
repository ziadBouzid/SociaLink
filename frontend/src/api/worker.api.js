import api from "./axios";

export const getWorkerNotifications = () => {
    return api.get("/worker/notifications");
};

export const markNotificationAsRead = (id) => {
    return api.patch(`/worker/notifications/${id}/read`);
};

export const markAllNotificationsAsRead = () => {
    return api.patch("/worker/notifications/read-all");
};

export const updateWorkerProfile = (data) => {
    return api.put("/worker/profile/update", data);
};
