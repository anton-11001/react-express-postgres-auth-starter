import type { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';

import axios from 'axios';

import { CONFIG } from 'src/config-global';

import { STORAGE_KEY, AUTH_SESSION_EXPIRED_EVENT } from 'src/auth/context/constant';

// ----------------------------------------------------------------------

export const endpoints = {
  auth: {
    me: '/api/auth/me',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    signIn: '/api/auth/login',
    signUp: '/api/auth/register',
    deleteMe: '/api/auth/me',
    updateMe: '/api/auth/me',
  },
};

type RetryRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const axiosInstance = axios.create({
  baseURL: CONFIG.site.serverUrl,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: CONFIG.site.serverUrl,
  withCredentials: true,
});

let refreshRequest: Promise<string> | null = null;

const normalizeError = (error: AxiosError) =>
  (error.response && error.response.data) || 'Something went wrong!';

const clearExpiredSession = () => {
  sessionStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_SESSION_EXPIRED_EVENT));
};

export const refreshSession = async (): Promise<string> => {
  if (refreshRequest) {
    return refreshRequest;
  }

  refreshRequest = refreshClient
    .post<{ accessToken?: string }>(endpoints.auth.refresh)
    .then((response) => {
      const { accessToken } = response.data;

      if (!accessToken) {
        throw new Error('Access token not found in refresh response');
      }

      sessionStorage.setItem(STORAGE_KEY, accessToken);

      return accessToken;
    })
    .catch((error) => {
      clearExpiredSession();
      throw error;
    })
    .finally(() => {
      refreshRequest = null;
    });

  return refreshRequest;
};

axiosInstance.interceptors.request.use((requestConfig) => {
  const accessToken = sessionStorage.getItem(STORAGE_KEY);

  if (accessToken) {
    requestConfig.headers.Authorization = `Bearer ${accessToken}`;
  }

  return requestConfig;
});

const refreshExcludedEndpoints = [
  endpoints.auth.logout,
  endpoints.auth.refresh,
  endpoints.auth.signIn,
  endpoints.auth.signUp,
];

const isRefreshExcluded = (url?: string): boolean =>
  refreshExcludedEndpoints.some((endpoint) => url?.endsWith(endpoint));

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const requestConfig = error.config as RetryRequestConfig | undefined;
    const shouldRefresh =
      error.response?.status === 401 &&
      requestConfig !== undefined &&
      !requestConfig._retry &&
      !isRefreshExcluded(requestConfig.url);

    if (shouldRefresh) {
      requestConfig._retry = true;

      try {
        const accessToken = await refreshSession();

        requestConfig.headers.Authorization = `Bearer ${accessToken}`;

        return await axiosInstance(requestConfig);
      } catch {
        return Promise.reject(normalizeError(error));
      }
    }

    return Promise.reject(normalizeError(error));
  }
);

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args: string | [string, AxiosRequestConfig]) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await axiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
