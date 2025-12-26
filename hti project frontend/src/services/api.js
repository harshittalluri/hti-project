import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8083/api";

// Attach token automatically
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getParents = () => axios.get(`${API_BASE}/parents`);
export const createParent = (data) => axios.post(`${API_BASE}/parents`, data);
export const addChild = (parentId, data) => axios.post(`${API_BASE}/parents/${parentId}/children`, data);
export const getChildrenByParent = (parentId) => axios.get(`${API_BASE}/parents/${parentId}/children`);
export const getParentById = (id) => axios.get(`${API_BASE}/parents/${id}`);
