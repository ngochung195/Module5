import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteBook, getBooks } from '../api/bookApi'

export default function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let ignore = false

    const loadBooks = async () => {
      try {
        const response = await getBooks()
        if (!ignore) {
          setBooks(response.data)
          setError('')
        }
      } catch (err) {
        console.error('Lỗi khi tải danh sách sách:', err)
        if (!ignore) {
          setError(
            'Không thể tải danh sách sách. Hãy đảm bảo Mock API đang chạy (npm run server).'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadBooks()

    return () => {
      ignore = true
    }
  }, [])

  const handleDelete = async (book) => {
    try {
      const response = await deleteBook(book.id)
      setBooks((prevBooks) => prevBooks.filter((item) => item.id !== book.id))
      alert(`Xóa sách "${book.title}" thành công! (Status: ${response.status})`)
    } catch (err) {
      console.error('Lỗi khi xóa sách:', err)
      alert('Xóa sách thất bại. Vui lòng thử lại!')
    }
  }

  return (
    <div className="page-container">
      <div className="card">
        <div className="header-row">
          <h1 className="page-title">Library</h1>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/add')}
          >
            Add a new Book
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p className="status-text">Đang tải danh sách sách...</p>
        ) : books.length === 0 ? (
          <p className="status-text">Chưa có cuốn sách nào trong thư viện.</p>
        ) : (
          <div className="table-wrapper">
            <table className="book-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Quantity</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td className="book-title-cell">{book.title}</td>
                    <td>{book.quantity}</td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="btn btn-edit"
                        onClick={() => navigate(`/edit/${book.id}`)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-delete"
                        onClick={() => handleDelete(book)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
