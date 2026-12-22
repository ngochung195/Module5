import { useLocation, useNavigate } from "react-router-dom";

const employees = [
  { id: 1, name: "Hoa", age: 20 },
  { id: 2, name: "Khánh", age: 25 },
  { id: 3, name: "Tú", age: 22 },
];

function EmployeeList() {
  const location = useLocation();
  const navigate = useNavigate();
  const account = location.state?.account;

  const handleViewDetail = (employee) => {
    navigate("/employee-detail", { state: { employee, account } });
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <div className="page-header">
          <div>
            <h1>Danh sách Nhân viên</h1>
            {account ? (
              <p className="account-info">
                Tài khoản đang đăng nhập: <strong>{account.email}</strong>
              </p>
            ) : (
              <p className="account-info warning-text">
                Chưa có thông tin tài khoản đăng nhập.
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </div>

        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.age}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleViewDetail(employee)}
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;
