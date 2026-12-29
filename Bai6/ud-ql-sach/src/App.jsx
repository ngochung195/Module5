import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddBook from './pages/AddBook'
import BookList from './pages/BookList'
import EditBook from './pages/EditBook'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/edit/:id" element={<EditBook />} />
      </Routes>
    </BrowserRouter>
  )
}
