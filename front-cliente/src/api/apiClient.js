import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const response = error?.response
    const data = response?.data

    if (!response) {
      return Promise.reject({
        message: 'Error de red. Verificá tu conexión o el backend local.',
      })
    }

    if (data?.message === 'Validation error' && Array.isArray(data.errors)) {
      return Promise.reject({
        message: data.message,
        errors: data.errors,
      })
    }

    if (response.status === 404) {
      return Promise.reject({
        message: data?.message || 'Route not found',
      })
    }

    return Promise.reject({
      message: data?.message || 'Ocurrió un error inesperado',
      errors: data?.errors,
    })
  }
)

export default api
