import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (email === 'admin@gmail.com' && password === 'letmein') {
      setError('')
      navigate('/home', { state: { account: { email } } })
    } else {
      setError('Email hoặc mật khẩu không chính xác. Vui lòng thử lại.')
    }
  }

  return (
    <div className="page-container">
      <div className="card">
        <div className="card-header">
          <h1>Đăng nhập</h1>
          <p className="subtitle">Vui lòng nhập thông tin tài khoản để tiếp tục</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setError('')
              }}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError('')
              }}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary">
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
