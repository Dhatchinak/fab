import axios from 'axios'
import { API_URL } from './constants'

const api = axios.create({ baseURL: API_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('layvio_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const submitContact = (data) => api.post('/contact', data)
export const getProjects = () => api.get('/projects')
export const getServices = () => api.get('/services')

export default api
