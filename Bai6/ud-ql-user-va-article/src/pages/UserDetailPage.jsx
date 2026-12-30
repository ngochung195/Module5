import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import articleApi from '../api/articleApi'
import userApi from '../api/userApi'
import ArticleManager from '../components/ArticleManager'

function UserDetailPage() {
  const { userId } = useParams()
  const navigate = useNavigate()

  const [currentUser, setCurrentUser] = useState(null)
  const [name, setName] = useState('')
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(Boolean(userId))
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!userId) {
      return
    }

    let ignore = false

    async function fetchUserAndArticles() {
      try {
        setLoading(true)
        setError('')
        const [userRes, articlesRes] = await Promise.all([
          userApi.getById(userId),
          articleApi.getByUserId(userId),
        ])
        if (!ignore) {
          setCurrentUser(userRes.data)
          setName(userRes.data.name || '')
          setArticles(articlesRes.data)
        }
      } catch (err) {
        if (!ignore) {
          setError('Không thể tải thông tin user. Vui lòng thử lại.')
          console.error(err)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchUserAndArticles()
    return () => {
      ignore = true
    }
  }, [userId])

  const handleUserSubmit = async (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      alert('Please enter user name.')
      return
    }

    try {
      setSubmitting(true)
      if (!currentUser) {
        const response = await userApi.create({ name: trimmed })
        setCurrentUser(response.data)
        setName(response.data.name)
        alert(
          `Create user successfully!\nResponse: ${JSON.stringify(response.data)}`
        )
      } else {
        const response = await userApi.update(currentUser.id, {
          ...currentUser,
          name: trimmed,
        })
        setCurrentUser(response.data)
        setName(response.data.name)
        alert(
          `Update user successfully!\nResponse: ${JSON.stringify(response.data)}`
        )
      }
    } catch (err) {
      alert(currentUser ? 'Failed to update user.' : 'Failed to create user.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleArticleCreated = (newArticle) => {
    setArticles((prev) => [...prev, newArticle])
  }

  const handleArticleUpdated = (updatedArticle) => {
    setArticles((prev) =>
      prev.map((item) => (item.id === updatedArticle.id ? updatedArticle : item))
    )
  }

  const handleArticleDeleted = (deletedId) => {
    setArticles((prev) => prev.filter((item) => item.id !== deletedId))
  }

  return (
    <div className="page-container">
      <div className="card">
        <div className="card-header">
          <h1>User Detail</h1>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p className="empty-state">Loading user details...</p>
        ) : (
          <>
            <form className="inline-form" onSubmit={handleUserSubmit}>
              <div className="form-group flex-1">
                <label htmlFor="user-name">Name</label>
                <input
                  id="user-name"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter user name"
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary align-end"
                disabled={submitting}
              >
                {currentUser ? 'Update' : 'Add'}
              </button>
            </form>

            {currentUser && (
              <ArticleManager
                userId={currentUser.id}
                articles={articles}
                onArticleCreated={handleArticleCreated}
                onArticleUpdated={handleArticleUpdated}
                onArticleDeleted={handleArticleDeleted}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default UserDetailPage
