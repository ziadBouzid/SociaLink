import api from "./axios";

export const addDiploma = async (formData) => {
    return await api.post("/diplomas/add", formData);
};

export const deleteDiploma = async (id) => {
    return await api.delete(`/diplomas/${id}`);
};
