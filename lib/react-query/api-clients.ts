import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

export type API_REQUEST_METHOD = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * Generic API Request (No Error Handling)
 *
 * Makes an API request using Axios without any built-in error handling.
 * This function assumes that the caller will handle any potential errors.
 *
 * @template T The expected data type of the response. Must be an object with a 'data' property.
 * @param method The HTTP method to use (GET, POST, PUT, PATCH, DELETE).
 * @param url The API endpoint URL.
 * @param data Optional data to send with the request (e.g., request body).
 * @param config Optional Axios request configuration.
 * @returns A Promise that resolves to an ApiResponse object containing the response data.
 */
export const makeRequest = async <T>(
  method: API_REQUEST_METHOD,
  url: string,
  data?: unknown,
  config: AxiosRequestConfig = { headers: {} }
): Promise<T> => {
  // console.log("💨 CONFIG ", config);

  const response: AxiosResponse<T> = await axios.request({
    method,
    url,
    data,
    ...config,
  })

  return response.data
}
 