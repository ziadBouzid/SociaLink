import api from "./axios";

export const fetchMissions = async (filters) => {
  const res = await api.get("/missions", { params: filters });
  return res.data.data; // ✅ retourne directement le tableau
};

export const getOpenMissions = () => {
  return api.get("/missions/open");
};


// CREATE MISSION (establishment)
export const createMission = (data) => {
  return api.post("/missions", data);
};