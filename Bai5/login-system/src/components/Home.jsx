import { useLocation, useNavigate } from 'react-router-dom'

function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const account = location.state?.account

  const handleLogout = () => {
    navigate('/', { replace: true })
  }

  if (!account) {
    return (
      <div className="page-container">
        <div className="card home-card">
          <div className="status-badge status-warning">Chưa đăng nhập</div>
          <h1>Yêu cầu đăng nhập</h1>
          <p className="subtitle">
            Bạn chưa đăng nhập vào hệ thống. Vui lòng đăng nhập để truy cập trang chủ.
          </p>
          <button type="button" className="btn-primary" onClick={() => navigate('/')}>
            Đi tới trang Đăng nhập
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="card home-card">
        <div className="status-badge status-success">Đăng nhập thành công</div>
        <h1>Welcome, {account.email}!</h1>
        <p className="subtitle">
          Bạn đã đăng nhập thành công vào hệ thống quản lý tài khoản.
        </p>

        <div className="account-box">
          <span className="account-label">Email tài khoản</span>
          <strong className="account-value">{account.email}</strong>
        </div>

        <button type="button" className="btn-secondary" onClick={handleLogout}>
          Đăng xuất
        </button>
      </div>
    </div>
  )
}

export default Home
