import api from './api'

export async function createAppointment(payload) {
  const response = await api.post('/appointments', payload)
  return response.data
}
