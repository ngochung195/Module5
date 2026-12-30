import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import articleApi from '../api/articleApi'
import userApi from '../api/userApi'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let ignore = false

    async function fetchUsers() {
      try {
        setLoading(true)
        setError('')
        const response = await userApi.getAll()
        if (!ignore) {
          setUsers(response.data)
        }
      } catch (err) {
        if (!ignore) {
          setError(
            'Không thể tải danh sách users. Vui lòng đảm bảo Mock API đang chạy (npm run api).'
          )
          console.error(err)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchUsers()
    return () => {
      ignore = true
    }
  }, [])

  const handleDeleteUser = async (user) => {
    try {
      const deletedArticles = await articleApi.removeByUserId(user.id)
      const userResponse = await userApi.remove(user.id)

      setUsers((prev) => prev.filter((item) => item.id !== user.id))

      alert(
        `Delete user "${user.name}" and ${deletedArticles.length} related article(s) successfully!\nStatus: ${userResponse.status}`
      )
    } catch (err) {
      alert('Failed to delete user. Please try again.')
      console.error(err)
    }
  }

  return (
    <div className="page-container">
      <div className="card">
        <div className="card-header">
          <h1>Users</h1>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/user/add')}
          >
            Add User
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p className="empty-state">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="empty-state">No users found. Click &quot;Add User&quot; to create one.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(`/user/${user.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => handleDeleteUser(user)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default UsersPage
