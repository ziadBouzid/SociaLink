import api from "./axios";

export const fetchCities = () => {
  return api.get("/cities");
};

export const fetchCitiesByRegion = (regionId) => {
  return api.get(`/region/${regionId}`);
};