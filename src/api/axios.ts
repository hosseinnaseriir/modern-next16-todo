import axios, { type AxiosRequestConfig } from 'axios';
import { showErrorToast } from '@/utils/toastMessages';
import { API_TIMEOUT, HTTP_STATUS } from './constants/config';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error('Base URI is not defined');
}

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case HTTP_STATUS.FORBIDDEN:
          showErrorToast('ACCESS_DENIED');
          break;
        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
          showErrorToast('SERVER_ERROR');
          break;
      }
    } else if (error.request) {
      showErrorToast('NETWORK_ERROR');
    }

    return Promise.reject(error);
  }
);

export const api = {
  get: <T>(endpoint: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(endpoint, config).then((res) => res.data),

  post: <T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.post<T>(endpoint, data, config).then((res) => res.data),

  put: <T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.put<T>(endpoint, data, config).then((res) => res.data),

  patch: <T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.patch<T>(endpoint, data, config).then((res) => res.data),

  delete: <T>(endpoint: string, config?: AxiosRequestConfig) =>
    axiosInstance.delete<T>(endpoint, config).then((res) => res.data),
};

