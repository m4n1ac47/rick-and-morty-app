import { useCallback, useEffect, useReducer, useRef } from 'react'

import { type AxiosError } from 'axios'
import toast from 'react-hot-toast'

import { isRequestCanceled, request } from './client'

type QueryParams = Record<string, string | number | boolean | undefined>

export interface ApiErrorResponse {
  error?: string
  message?: string
}

type ApiError = AxiosError<ApiErrorResponse>

interface State<T> {
  data: T | null
  loading: boolean
  error: ApiError | null
}

type Action<T> =
  | { type: 'START' }
  | { type: 'SUCCESS'; payload: T }
  | { type: 'ERROR'; payload: ApiError }

function reducer<T>(state: State<T>, action: Action<T>): State<T> {
  switch (action.type) {
    case 'START':
      return { ...state, loading: true, error: null }
    case 'SUCCESS':
      return { data: action.payload, loading: false, error: null }
    case 'ERROR':
      return { data: null, loading: false, error: action.payload }
  }
}

export function useQuery<T>(url: string, params?: QueryParams) {
  const [state, dispatch] = useReducer(reducer<T>, {
    data: null,
    loading: true,
    error: null
  })

  const abortControllerRef = useRef<AbortController | null>(null)
  const serializedParams = params ? JSON.stringify(params) : ''

  const refetch = useCallback(() => {
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    dispatch({ type: 'START' })

    const parsedParams = serializedParams
      ? JSON.parse(serializedParams)
      : undefined

    request<T>({
      url,
      method: 'GET',
      params: parsedParams,
      signal: controller.signal
    })
      .then((result) => {
        dispatch({ type: 'SUCCESS', payload: result })
      })
      .catch((err: ApiError) => {
        if (isRequestCanceled(err)) return

        dispatch({ type: 'ERROR', payload: err })

        const status = err.response?.status
        if (status && status >= 400 && status < 500) {
          const rawMsg =
            err.response?.data?.error || err.response?.data?.message
          const msg =
            typeof rawMsg === 'string' ? rawMsg : 'Ошибка при загрузке данных'

          toast.error(msg, { id: msg })
        }
      })
  }, [url, serializedParams])

  useEffect(() => {
    refetch()
    return () => abortControllerRef.current?.abort()
  }, [refetch])

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refetch
  }
}
