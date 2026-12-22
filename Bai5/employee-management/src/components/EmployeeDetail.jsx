import { useLocation, useNavigate } from "react-router-dom";

function EmployeeDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee;
  const account = location.state?.account;

  const handleBack = () => {
    navigate("/employees", { state: account ? { account } : undefined });
  };

  return (
    <div className="container">
      <div className="card detail-card">
        <h1>Chi tiết Nhân viên</h1>

        {employee ? (
          <div className="detail-info">
            <div className="detail-row">
              <span className="detail-label">ID:</span>
              <span className="detail-value">{employee.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{employee.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Age:</span>
              <span className="detail-value">{employee.age}</span>
            </div>
          </div>
        ) : (
          <div className="error-message" role="alert">
            Chưa chọn nhân viên nào. Vui lòng quay lại danh sách để chọn nhân
            viên cần xem chi tiết.
          </div>
        )}

        <div className="detail-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleBack}
          >
            Quay lại
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;
