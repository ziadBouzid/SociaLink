import api from "./axios";

export const fetchSpecialities = () => {
  return api.get("/specialities");
};