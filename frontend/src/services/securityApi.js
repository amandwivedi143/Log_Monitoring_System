import axios from "axios";
import { API_BASE_URL } from "../config/api";

export const getHealth = () => axios.get(`${API_BASE_URL}/health`);

export const getLatestAnalysis = () => axios.get(`${API_BASE_URL}/ai/latest`);

export const getSuspiciousLogs = () =>
  axios.get(`${API_BASE_URL}/logs/suspicious`);

export const runAnalysis = () => axios.post(`${API_BASE_URL}/ai/analyse`);
