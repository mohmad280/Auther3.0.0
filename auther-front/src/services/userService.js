import apiClient from "./apiClient";

export const getCurrentUser = () =>
  apiClient.get("/api/users/me").then(r => r.data);
