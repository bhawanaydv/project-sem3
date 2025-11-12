import axios from "axios";

const BASE_URL = "http://localhost:5004/api/songs";
const api = axios.create({ baseURL: BASE_URL, withCredentials: true });


export const createSongAPI = (formData, onUploadProgress) => {
  return api.post("/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};


export const getSongsAPI = (search = "") => {
  return api.get("/get", { params: { search } });
};


export const getRecentSongsAPI = () => {
  return api.get("/recent");
};


export const getSongByIdAPI = (id) => {
  return api.get(`/${id}`);
};


export const playSongAPI = (id) => {
  return api.post(`/play/${id}`);
};


export const getCreatorSongsAPI = () => {
  return api.get("/creator/songs");
};

export const updateSongAPI = (id, formData) => {
  return api.put(`/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const deleteSongAPI = (id) => {
  return api.delete(`/${id}`);
};