import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import ReadingProgress from './components/ReadingProgress'
import Home from './pages/Home'
import Chapter from './pages/Chapter'
import Law from './pages/Law'

export default function App() {
  return (
    <BrowserRouter>
      <ReadingProgress />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapter/:id" element={<Chapter />} />
          <Route path="/law" element={<Law />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
