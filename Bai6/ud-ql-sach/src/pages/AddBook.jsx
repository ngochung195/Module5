import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBook } from '../api/bookApi'

export default function AddBook() {
  const [form, setForm] = useState({
    title: '',
    quantity: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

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
      const response = await createBook({
        title: trimmedTitle,
        quantity: parsedQuantity,
      })
      alert(
        `Tạo sách thành công!\nStatus: ${response.status}\nTitle: ${response.data.title}\nQuantity: ${response.data.quantity}`
      )
      navigate('/')
    } catch (err) {
      console.error('Lỗi khi tạo sách:', err)
      alert('Tạo sách thất bại. Vui lòng thử lại!')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-container">
      <div className="card form-card">
        <h1 className="page-title">Add a new Book</h1>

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
              {submitting ? 'Adding...' : 'Add'}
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
      </div>
    </div>
  )
}
