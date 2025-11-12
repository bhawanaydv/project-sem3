import axios from "axios";

const BASE_URL = "http://localhost:5004/api/playlists";
const api = axios.create({ baseURL: BASE_URL, withCredentials: true });


export const createPlaylistAPI = (data) => api.post("/create", data);


export const getPlaylistByIdAPI = (id) => api.get(`/${id}`);


export const getUserPlaylistsAPI = () => api.get("/");

export const updatePlaylistAPI = (id, data) =>
  api.patch(`/${id}`, data, {
    headers: { "Content-Type": "application/json" },
  });



export const deletePlaylistAPI = (id) => api.delete(`/${id}`);


export const addSongToPlaylistAPI = (id, songId) =>
  api.patch(`/${id}/add-song`, { songId });


export const removeSongFromPlaylistAPI = (id, songId) =>
  api.patch(`/${id}/remove-song`, { songId });