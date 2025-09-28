import axios, { type AxiosResponse } from 'axios';

const API_BASE_URL = 'https://eventregistry.org/api/v1';
const API_KEY =
  import.meta.env.VITE_NEWS_API_KEY || 'e8ab7d63-e25c-4f85-8921-a2d1b8043a75';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export interface RequestConfig<TData = any> {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: TData;
  params?: Record<string, any>;
}

export const request = async <TRequest = any, TResponse = any>(
  config: RequestConfig<TRequest>
): Promise<TResponse> => {
  try {
    const response: AxiosResponse<TResponse> = await apiClient.request({
      url: config.url,
      method: config.method,
      data: config.data,
      params: {
        ...config.params,
        apiKey: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};
