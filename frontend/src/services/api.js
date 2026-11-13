import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const generateBlueprint = (idea) =>
  api.post('/generate', { idea }).then((r) => r.data)

export const getHistory = () =>
  api.get('/history').then((r) => r.data)

export const deleteHistory = (id) =>
  api.delete(`/history/${id}`).then((r) => r.data)
