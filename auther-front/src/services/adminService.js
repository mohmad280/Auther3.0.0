import apiClient from "./apiClient";

export const getAllUsers = (page = 0, size = 100) =>
  apiClient.get(`/api/users?page=${page}&size=${size}`).then(r => r.data);

export const updateUserStatus = (id, status) =>
  apiClient.patch(`/api/users/${id}/status`, { status }).then(r => r.data);

export const deleteUser = (id) =>
  apiClient.delete(`/api/users/${id}`);

export const getRegistrationSettings = () =>
  apiClient.get("/api/registration-settings").then(r => r.data);

export const saveRegistrationSettings = (data) =>
  apiClient.put("/api/registration-settings", data).then(r => r.data);
