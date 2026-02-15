import api from "./axios";

export const searchWorkers = async (filters) => {
    const queryParams = new URLSearchParams(filters).toString();
    return await api.get(`/establishment/workers?${queryParams}`);
};

export const getMyEstablishmentMissions = async () => {
    return await api.get("/establishments/missions");
}

export const getWorkerById = async (id) => {
    return await api.get(`/establishment/workers/${id}`);
}

export const getEstablishmentProfile = async () => {
    return await api.get("/establishment/profile");
}

export const updateEstablishmentProfile = async (data) => {
    return await api.put("/establishment/profile", data);
}
