import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { GuestRoute, PrivateRoute } from './routes/guards'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import BoardPage from './pages/BoardPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cadastro" element={<SignupPage />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route path="/p/:projectId?" element={<BoardPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/p" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
