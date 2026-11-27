import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
})

export const generateBlueprint = (idea) =>
  api.post('/generate', { idea }).then((r) => r.data)

export const getHistory = () =>
  api.get('/history').then((r) => r.data)

export const deleteHistory = (id) =>
  api.delete(`/history/${id}`).then((r) => r.data)
