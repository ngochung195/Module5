import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import {
  getContactById,
  updateContact,
  uploadImage,
} from '../services/contactApi'

export default function EditContact() {
  const { id } = useParams()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    image: '',
  })
  const [selectedFile, setSelectedFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadNote, setUploadNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const loadContact = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await getContactById(id)
        const data = res.data
        setForm({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          image: data.image || '',
        })
      } catch (err) {
        console.error(err)
        setError('Không tìm thấy thông tin liên hệ cần chỉnh sửa.')
      } finally {
        setLoading(false)
      }
    }

    loadContact()
  }, [id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setSelectedFile(file)
    setUploading(true)
    setUploadNote('')

    try {
      const { url, isFallback } = await uploadImage(file)
      setForm((prev) => ({ ...prev, image: url }))
      if (isFallback) {
        setUploadNote('Đã chọn ảnh (dùng ảnh local do ConvertAPI không phản hồi).')
      } else {
        setUploadNote(`Đã tải ảnh lên: ${file.name}`)
      }
    } catch (err) {
      console.error(err)
      alert('Không thể tải ảnh lên. Vui lòng thử lại.')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert('Vui lòng điền đầy đủ Name, Email và Phone.')
      return
    }

    try {
      setSubmitting(true)
      const res = await updateContact(id, {
        id,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        image: form.image,
      })
      alert(
        `Update contact successfully!\nName: ${res.data.name}\nEmail: ${res.data.email}\nPhone: ${res.data.phone}`,
      )
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Update contact failed! Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page-container">
      <div className="card form-card">
        <header className="page-header">
          <h1>Edit Contact</h1>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/')}
          >
            Back
          </button>
        </header>

        {loading ? (
          <div className="status-message">Đang tải thông tin liên hệ...</div>
        ) : error ? (
          <div className="alert-error" role="alert">
            <span>{error}</span>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="avatar-upload-row">
              <Avatar src={form.image} name={form.name} size="lg" />
              <div className="avatar-upload-controls">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only-input"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploading ? 'Uploading...' : 'Change Image'}
                </button>
                {selectedFile && !uploading && (
                  <span className="helper-text">
                    {uploadNote || selectedFile.name}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-success"
                disabled={submitting || uploading}
              >
                {submitting ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  )
}
