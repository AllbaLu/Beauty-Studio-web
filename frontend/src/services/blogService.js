import api from './api'

export async function getBlogs() {
  const response = await api.get('/blogs')
  return response.data
}
