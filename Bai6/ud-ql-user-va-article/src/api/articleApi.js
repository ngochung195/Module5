import axiosClient from './axiosClient'

const articleApi = {
  getAll() {
    return axiosClient.get('/articles')
  },
  async getByUserId(userId) {
    const response = await axiosClient.get('/articles')
    const filtered = response.data.filter(
      (article) => String(article.user_id) === String(userId)
    )
    return { ...response, data: filtered }
  },
  create(data) {
    return axiosClient.post('/articles', data)
  },
  update(id, data) {
    return axiosClient.put(`/articles/${id}`, data)
  },
  remove(id) {
    return axiosClient.delete(`/articles/${id}`)
  },
  async removeByUserId(userId) {
    const { data: userArticles } = await this.getByUserId(userId)
    return Promise.all(
      userArticles.map((article) => this.remove(article.id))
    )
  },
}

export default articleApi
