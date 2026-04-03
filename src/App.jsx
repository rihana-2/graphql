import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Overview from './components/Overview'
import AlbumsPage from './components/AlbumsPage'
import TodosPage from './components/TodosPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Overview />} />
          <Route path="albums" element={<AlbumsPage />} />
          <Route path="todos" element={<TodosPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
