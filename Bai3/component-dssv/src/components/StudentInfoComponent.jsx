import './StudentInfoComponent.css'

function StudentInfoComponent() {
  const students = [
    { id: 1, name: 'Nguyễn Văn An', age: 20, address: 'Hà Nội' },
    { id: 2, name: 'Trần Thị Bình', age: 21, address: 'Đà Nẵng' },
    { id: 3, name: 'Lê Minh Cường', age: 19, address: 'TP. Hồ Chí Minh' },
    { id: 4, name: 'Phạm Thu Dung', age: 22, address: 'Hải Phòng' },
    { id: 5, name: 'Hoàng Quốc Khánh', age: 20, address: 'Cần Thơ' },
  ]

  return (
    <div className="student-container">
      <h1 className="student-title">Danh sách sinh viên</h1>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentInfoComponent
