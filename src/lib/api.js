import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

// also accept token via Bearer for cross-cookie issues
api.interceptors.request.use((config) => {
  const t = localStorage.getItem("cw_session_token");
  if (t) config.headers["Authorization"] = `Bearer ${t}`;
  return config;
});
