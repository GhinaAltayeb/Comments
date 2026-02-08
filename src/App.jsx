import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import CommentsPage from './pages/CommentsPage'

function App() {
  return (
    <>
      <BrowserRouter basename='Comments'>
        <Routes>
          <Route index path='/' element={<CommentsPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
