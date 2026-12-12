import { createBrowserRouter, Navigate } from 'react-router-dom'
import CoverPage from '../../pages/CoverPage'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import OtpPage from '../../pages/OtpPage'
import EstablishmentPage from '../../pages/EstablishmentPage'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/verify-otp', element: <OtpPage /> },
  { path: '/establishment', element: <EstablishmentPage /> },
  { path: '/cover', element: <CoverPage /> },
])