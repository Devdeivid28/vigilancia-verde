import axios from 'axios';
import { API_URL } from './config';
import type { AuthResult } from './types';
let accessToken: string | null = null;
export const setAccessToken = (value: string | null) => { accessToken = value; };
export const api = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 15000 });
const refreshClient = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 15000 });
let refreshing: Promise<AuthResult> | null = null;
export function refreshAccess() {
  if (!refreshing) refreshing = refreshClient.post<AuthResult>('/auth/refresh').then(({ data }) => { setAccessToken(data.accessToken); return data; }).finally(() => { refreshing = null; });
  return refreshing;
}
api.interceptors.request.use(config => { if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`; return config; });
api.interceptors.response.use(response => response, async error => {
  const config = error.config;
  if (error.response?.status === 401 && config && !config._retry && !['/auth/login', '/auth/refresh', '/auth/logout'].includes(config.url)) {
    config._retry = true;
    try { const data = await refreshAccess(); config.headers.Authorization = `Bearer ${data.accessToken}`; return await api(config); }
    catch { setAccessToken(null); window.dispatchEvent(new Event('sinea:session-expired')); }
  }
  return Promise.reject(error);
});
export function apiError(error: unknown, fallback = 'Não foi possível concluir. Tente novamente.') {
  if (axios.isAxiosError(error) && typeof error.response?.data?.message === 'string') return error.response.data.message;
  return error instanceof Error ? error.message : fallback;
}
