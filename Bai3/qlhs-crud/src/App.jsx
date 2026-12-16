import { useState } from 'react'
import './App.css'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
}

function App() {
  const [studentList, setStudentList] = useState([])
  const [form, setForm] = useState(INITIAL_FORM)
  const [isValid, setIsValid] = useState(false)
  const [indexSelected, setIndexSelected] = useState(-1)
  const [errorMessage, setErrorMessage] = useState('')

  const validate = (formData) => {
    const name = formData.name.trim()
    const phone = formData.phone.trim()
    const email = formData.email.trim()

    if (!name || !phone || !email) {
      setIsValid(false)
      return {
        valid: false,
        message: 'Vui lòng điền đầy đủ cả 3 trường Name, Phone và Email.',
      }
    }

    if (!/^\d+$/.test(phone)) {
      setIsValid(false)
      return {
        valid: false,
        message: 'Trường Phone chỉ cho phép nhập số.',
      }
    }

    setIsValid(true)
    return { valid: true, message: '' }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const updatedForm = {
      ...form,
      [name]: value,
    }
    setForm(updatedForm)
    validate(updatedForm)
    if (errorMessage) {
      setErrorMessage('')
    }
  }

  const handleSubmit = () => {
    const validation = validate(form)
    if (!validation.valid) {
      setErrorMessage(validation.message)
      return
    }

    const sanitizedStudent = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    }

    const newList = [...studentList]
    if (indexSelected > -1) {
      newList.splice(indexSelected, 1, sanitizedStudent)
    } else {
      newList.push(sanitizedStudent)
    }

    setStudentList(newList)
    setForm(INITIAL_FORM)
    setIsValid(false)
    setIndexSelected(-1)
    setErrorMessage('')
  }

  const handleSelect = (studentSelected, index) => {
    const selectedForm = { ...studentSelected }
    setForm(selectedForm)
    setIndexSelected(index)
    validate(selectedForm)
    setErrorMessage('')
  }

  const handleDelete = (index) => {
    const newList = [...studentList]
    newList.splice(index, 1)
    setStudentList(newList)

    if (index === indexSelected) {
      setForm(INITIAL_FORM)
      setIsValid(false)
      setIndexSelected(-1)
      setErrorMessage('')
    } else if (index < indexSelected) {
      setIndexSelected((prevIndex) => prevIndex - 1)
    }
  }

  return (
    <div className="container">
      <h1>Student List</h1>

      <div className="student-form">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Nhập tên sinh viên"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone:</label>
          <input
            id="phone"
            name="phone"
            type="text"
            inputMode="numeric"
            placeholder="Nhập số điện thoại (chỉ nhập số)"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Nhập địa chỉ email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {errorMessage && <p className="error-message">{errorMessage}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-submit"
            onClick={handleSubmit}
            data-valid={isValid}
          >
            Submit
          </button>
          {indexSelected > -1 && (
            <span className="editing-hint">
              Đang chỉnh sửa sinh viên ở dòng #{indexSelected + 1}
            </span>
          )}
        </div>
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {studentList.length === 0 ? (
            <tr>
              <td colSpan={4} className="empty-row">
                Chưa có sinh viên nào trong danh sách.
              </td>
            </tr>
          ) : (
            studentList.map((student, index) => (
              <tr
                key={`${student.email}-${student.phone}-${index}`}
                className={index === indexSelected ? 'selected-row' : ''}
              >
                <td>{student.name}</td>
                <td>{student.phone}</td>
                <td>{student.email}</td>
                <td className="action-cell">
                  <button
                    type="button"
                    className="btn btn-edit"
                    onClick={() => handleSelect(student, index)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-delete"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App
