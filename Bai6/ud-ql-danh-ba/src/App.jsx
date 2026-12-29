import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AddContact from './pages/AddContact'
import ContactList from './pages/ContactList'
import EditContact from './pages/EditContact'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ContactList />} />
        <Route path="/add" element={<AddContact />} />
        <Route path="/edit/:id" element={<EditContact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
