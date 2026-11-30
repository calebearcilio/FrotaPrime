import axios from "axios";
import type { ApiErrorResponse } from "@frota-prime/contracts";
import {
  AUTH_SESSION_KEY,
  AUTH_UNAUTHORIZED_EVENT,
  clearStoredSession,
} from "../../auth/context/sessionStorage";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

const isPublicAuthRequest = (url?: string) =>
  /\/auth\/(login|signup|cadastro)(?:\?|$)/.test(url ?? "");

httpClient.interceptors.request.use((config) => {
  if (!isPublicAuthRequest(config.url)) {
    const storedSession = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (storedSession) {
      try {
        const { token } = JSON.parse(storedSession) as { token?: string };
        if (token) config.headers.Authorization = `Bearer ${token}`;
      } catch {
        clearStoredSession();
      }
    }
  }

  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !isPublicAuthRequest(error.config?.url)
    ) {
      clearStoredSession();
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
    }

    return Promise.reject(error);
  },
);

export const getApiErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const validationMessage = error.response?.data?.errors?.[0]?.description;
    return validationMessage ?? error.response?.data?.message ?? fallback;
  }

  return fallback;
};

export default httpClient;
