import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})

api.interceptors.request.use((config) => {
  config.headers['x-interview-app'] = 'react-entrevista'
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message ?? 'Fallo en llamada HTTP'
    return Promise.reject(new Error(message))
  },
)
