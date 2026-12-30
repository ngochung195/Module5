import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import UserDetailPage from './pages/UserDetailPage'
import UsersPage from './pages/UsersPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/user/add" element={<UserDetailPage key="add" />} />
        <Route path="/user/:userId" element={<UserDetailPage key="edit" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
