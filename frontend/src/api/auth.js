import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE_URL;

export const loginApi = (data) => axios.post(`${BASE}/api/auth/login`, data);
export const registerApi = (data) => axios.post(`${BASE}/api/auth/register`, data);
