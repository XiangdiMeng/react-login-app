import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginForm from './components/LoginForm'
import Layout from './components/SimpleLayout'
import Dashboard from './components/FullDashboard'
import ProjectsPage from './pages/SimpleProjectsPage'
import TeamPage from './pages/TeamPage'
import ReportsPage from './pages/ReportsPage'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (credentials) => {
    setUser(credentials.email)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />
  }

  const routes = (
    <Routes>
      <Route path="/" element={<Dashboard user={user} />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )

  return (
    <Layout user={user} onLogout={handleLogout} routes={routes} />
  )
}

export default App
