import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { deleteContact, getContacts } from '../services/contactApi'

export default function ContactList() {
  const navigate = useNavigate()
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const loadContacts = async () => {
    try {
      const res = await getContacts()
      setContacts(Array.isArray(res.data) ? res.data : [])
      setError('')
    } catch (err) {
      console.error(err)
      setError(
        'Không thể tải danh sách danh bạ. Hãy kiểm tra Mock API server đang chạy ở cổng 3001.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleRetry = () => {
    setLoading(true)
    setError('')
    loadContacts()
  }

  useEffect(() => {
    let active = true
    getContacts()
      .then((res) => {
        if (!active) return
        setContacts(Array.isArray(res.data) ? res.data : [])
        setError('')
      })
      .catch((err) => {
        if (!active) return
        console.error(err)
        setError(
          'Không thể tải danh sách danh bạ. Hãy kiểm tra Mock API server đang chạy ở cổng 3001.',
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleDelete = async (contact) => {
    try {
      setDeletingId(contact.id)
      const res = await deleteContact(contact.id)
      setContacts((prev) => prev.filter((item) => item.id !== contact.id))
      alert(
        `Delete contact "${contact.name}" successfully! (Status: ${res.status})`,
      )
    } catch (err) {
      console.error(err)
      alert('Delete contact failed! Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="page-container">
      <div className="card">
        <header className="page-header">
          <h1>Contacts</h1>
          <button
            type="button"
            className="btn btn-success"
            onClick={() => navigate('/add')}
          >
            Add Contact
          </button>
        </header>

        {error && (
          <div className="alert-error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleRetry}
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="status-message">Đang tải danh sách danh bạ...</div>
        ) : contacts.length === 0 ? (
          <div className="status-message">
            Chưa có liên hệ nào. Nhấn &ldquo;Add Contact&rdquo; để tạo mới.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="contacts-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td>
                      <div className="contact-name-cell">
                        <Avatar src={contact.image} name={contact.name} size="md" />
                        <span className="contact-name">{contact.name}</span>
                      </div>
                    </td>
                    <td>{contact.email}</td>
                    <td>{contact.phone}</td>
                    <td className="actions-col">
                      <div className="action-buttons">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => navigate(`/edit/${contact.id}`)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={deletingId === contact.id}
                          onClick={() => handleDelete(contact)}
                        >
                          {deletingId === contact.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
