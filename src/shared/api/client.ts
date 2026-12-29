import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig
} from 'axios'
import toast from 'react-hot-toast'

declare module 'axios' {
  export interface AxiosRequestConfig {
    silent?: boolean
  }
}

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://rickandmortyapi.com/api/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<{ error?: string; message?: string }>) => {
    if (axios.isCancel(error) || error.config?.silent) {
      return Promise.reject(error)
    }

    const status = error.response?.status

    if (!error.response) {
      toast.error('Нет соединения с сервером. Проверьте интернет.', {
        id: 'network-error'
      })
    } else if (status && status >= 500) {
      toast.error('Ошибка на сервере. Попробуйте позже.', {
        id: 'server-error'
      })
    }

    return Promise.reject(error)
  }
)

export const request = <T>(config: AxiosRequestConfig): Promise<T> => {
  return apiClient(config) as unknown as Promise<T>
}

export const isRequestCanceled = (error: unknown): boolean => {
  return axios.isCancel(error)
}

export default apiClient
