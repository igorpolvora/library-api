import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_URL
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwtToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  login: (username, password) =>
    api.post('/auth/login', { username, password })
}

export const bookService = {
  list: () => api.get('/books'),
  create: (book) => api.post('/books', book),
  get: (id) => api.get(`/books/${id}`),
  update: (id, book) => api.put(`/books/${id}`, book),
  delete: (id) => api.delete(`/books/${id}`)
}

export const userService = {
  list: () => api.get('/users'),
  create: (user) => api.post('/users', user),
  get: (id) => api.get(`/users/${id}`),
  update: (id, user) => api.put(`/users/${id}`, user),
  delete: (id) => api.delete(`/users/${id}`)
}

export const loanService = {
  list: () => api.get('/loans'),
  create: (loan) => api.post('/loans', loan),
  returnBook: (id) => api.put(`/loans/${id}/return`),
  byUser: (userId) => api.get(`/loans/user/${userId}`)
}

export default api
