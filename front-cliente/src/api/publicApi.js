import api from './apiClient'

export async function getSettings() {
  const res = await api.get('/settings')
  return res.data
}

export async function getPublicVehicles(params) {
  const res = await api.get('/vehicles', { params })
  return res.data
}

export async function getPublicVehicleById(id) {
  const res = await api.get(`/vehicles/${id}`)
  return res.data
}

export async function createPublicLead(data) {
  const res = await api.post('/leads', data)
  return res.data
}

export async function createPublicTestDrive(data) {
  const res = await api.post('/test-drives', data)
  return res.data
}
