import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim() === "admin@gmail.com" && password === "letmein") {
      setError("");
      navigate("/employees", { state: { account: { email: email.trim() } } });
    } else {
      setError("Email hoặc mật khẩu không đúng. Vui lòng thử lại!");
    }
  };

  return (
    <div className="container">
      <div className="card login-card">
        <h1>Đăng nhập</h1>
        <p className="subtitle">Hệ thống Quản lý Nhân viên</p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
