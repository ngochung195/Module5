import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBookById, updateBook } from '../api/bookApi'

export default function EditBook() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    quantity: '',
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await getBookById(id)
        setForm({
          title: response.data.title ?? '',
          quantity: String(response.data.quantity ?? ''),
        })
      } catch (err) {
        console.error('Lỗi khi tải thông tin sách:', err)
        setError('Không tìm thấy thông tin sách cần chỉnh sửa.')
      } finally {
        setLoading(false)
      }
    }

    fetchBook()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedTitle = form.title.trim()
    const parsedQuantity = Number(form.quantity)

    if (!trimmedTitle) {
      alert('Vui lòng nhập Title!')
      return
    }

    if (form.quantity === '' || Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      alert('Vui lòng nhập Quantity hợp lệ!')
      return
    }

    try {
      setSubmitting(true)
      const response = await updateBook(id, {
        title: trimmedTitle,
        quantity: parsedQuantity,
      })
      alert(
        `Chỉnh sửa sách thành công!\nStatus: ${response.status}\nTitle: ${response.data.title}\nQuantity: ${response.data.quantity}`
      )
      navigate('/')
    } catch (err) {
      console.error('Lỗi khi chỉnh sửa sách:', err)
      alert('Chỉnh sửa sách thất bại. Vui lòng thử lại!')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-container">
      <div className="card form-card">
        <h1 className="page-title">Edit</h1>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <p className="status-text">Đang tải thông tin sách...</p>
        ) : (
          <form onSubmit={handleSubmit} className="book-form">
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                placeholder="Nhập tên sách..."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="0"
                value={form.quantity}
                onChange={handleChange}
                placeholder="Nhập số lượng..."
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/')}
              >
                Back
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
