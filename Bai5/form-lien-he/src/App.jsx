import { Formik } from 'formik'
import './App.css'

const REGEX = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/

const initialValues = {
  name: '',
  email: '',
  phone: '',
}

function App() {
  const handleValidate = (values) => {
    const errors = {}

    if (!values.name.trim()) {
      errors.name = 'Required'
    }

    if (!values.email.trim()) {
      errors.email = 'Required'
    } else if (!REGEX.test(values.email)) {
      errors.email = 'Invalid email address'
    }

    if (!values.phone.trim()) {
      errors.phone = 'Required'
    }

    return errors
  }

  const handleSubmit = () => {
    alert('Add contact successfully!!!')
  }

  return (
    <div className="container">
      <div className="contact-card">
        <h1>Contact Form</h1>
        <Formik
          initialValues={initialValues}
          validate={handleValidate}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form onSubmit={handleSubmit} noValidate>
              <div
                className={`custom-input ${
                  errors.name && touched.name ? 'custom-input-error' : ''
                }`}
              >
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.name && touched.name && (
                  <p className="error">{errors.name}</p>
                )}
              </div>

              <div
                className={`custom-input ${
                  errors.email && touched.email ? 'custom-input-error' : ''
                }`}
              >
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.email && touched.email && (
                  <p className="error">{errors.email}</p>
                )}
              </div>

              <div
                className={`custom-input ${
                  errors.phone && touched.phone ? 'custom-input-error' : ''
                }`}
              >
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.phone && touched.phone && (
                  <p className="error">{errors.phone}</p>
                )}
              </div>

              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default App
