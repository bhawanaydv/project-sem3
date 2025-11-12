import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5004/api/user", // adjust if backend port changes
  withCredentials: true,
});

// 🟢 SIGNUP USER
export const signupUser = (formData) => API.post("/signup", formData, {
  headers: { "Content-Type": "multipart/form-data" },
});

// 🟢 LOGIN USER
export const loginUser = (data) => API.post("/login", data);

// 🟢 LOGOUT USER
export const logoutUser = () => API.post("/logout");

// 🟢 GET CURRENT AUTHENTICATED USER
export const fetchCurrentUser = () => API.get("/auth");

// 🟢 UPGRADE TO CREATOR
export const upgradeCreator = () => API.patch("/upgrade-creator");

// 🟢 UPDATE USER (with or without image)
export const updateUser = (userId, formData) =>
  API.patch(`/${userId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// 🟢 DELETE USER
export const deleteUser = () => API.delete("/delete");
