import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetail from "./components/EmployeeDetail";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/employees" element={<EmployeeList />} />
      <Route path="/employee-detail" element={<EmployeeDetail />} />
    </Routes>
  );
}

export default App;
