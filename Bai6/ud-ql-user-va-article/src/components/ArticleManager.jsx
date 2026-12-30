import { useState } from 'react'
import articleApi from '../api/articleApi'

function ArticleManager({
  userId,
  articles,
  onArticleCreated,
  onArticleUpdated,
  onArticleDeleted,
}) {
  const [title, setTitle] = useState('')
  const [editingArticle, setEditingArticle] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleAddArticle = async (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      alert('Please enter article title.')
      return
    }

    try {
      setSubmitting(true)
      const response = await articleApi.create({
        title: trimmed,
        user_id: userId,
      })
      onArticleCreated(response.data)
      setTitle('')
      alert(
        `Create article successfully!\nResponse: ${JSON.stringify(response.data)}`
      )
    } catch (err) {
      alert('Failed to create article.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleStartEdit = (article) => {
    setEditingArticle(article)
    setEditTitle(article.title)
  }

  const handleCancelEdit = () => {
    setEditingArticle(null)
    setEditTitle('')
  }

  const handleUpdateArticle = async (e) => {
    e.preventDefault()
    const trimmed = editTitle.trim()
    if (!trimmed) {
      alert('Please enter article title.')
      return
    }

    try {
      setSubmitting(true)
      const response = await articleApi.update(editingArticle.id, {
        ...editingArticle,
        title: trimmed,
        user_id: userId,
      })
      onArticleUpdated(response.data)
      setEditingArticle(null)
      setEditTitle('')
      alert(
        `Update article successfully!\nResponse: ${JSON.stringify(response.data)}`
      )
    } catch (err) {
      alert('Failed to update article.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteArticle = async (article) => {
    try {
      const response = await articleApi.remove(article.id)
      onArticleDeleted(article.id)
      alert(
        `Delete article "${article.title}" successfully!\nStatus: ${response.status}`
      )
    } catch (err) {
      alert('Failed to delete article.')
      console.error(err)
    }
  }

  return (
    <div className="section-divider">
      <h2>Article</h2>

      {editingArticle ? (
        <form className="edit-article-box" onSubmit={handleUpdateArticle}>
          <div className="form-group">
            <label htmlFor="edit-article-title">Title</label>
            <input
              id="edit-article-title"
              type="text"
              className="form-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Enter article title"
              autoFocus
            />
          </div>
          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              Update
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleCancelEdit}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <form className="inline-form" onSubmit={handleAddArticle}>
            <div className="form-group flex-1">
              <label htmlFor="article-title">Title</label>
              <input
                id="article-title"
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter article title"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary align-end"
              disabled={submitting}
            >
              Add
            </button>
          </form>

          {articles.length === 0 ? (
            <p className="empty-state">No articles for this user yet.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article.id}>
                    <td>{article.title}</td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => handleStartEdit(article)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDeleteArticle(article)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  )
}

export default ArticleManager
