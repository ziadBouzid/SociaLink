import api from "./axios";

export const fetchRegions = () => {
    return api.get("/regions");
};
