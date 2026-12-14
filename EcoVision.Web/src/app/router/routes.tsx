import { createBrowserRouter } from 'react-router-dom';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { ElectricityPage } from '@/pages/ElectricityPage';
import { EmissionFactorsPage } from '@/pages/EmissionFactorsPage';
import { ForbiddenPage } from '@/pages/ForbiddenPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { VerifyEmailPage } from '@/pages/VerifyEmailPage';
import { WaterPage } from '@/pages/WaterPage';
import { AuthFlowRoute, PrivateRoute, PublicRoute } from './guards';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <AuthFlowRoute step="verify" />,
    children: [{ path: '/verify-email', element: <VerifyEmailPage /> }],
  },
  {
    element: <AuthFlowRoute step="onboarding" />,
    children: [{ path: '/onboarding', element: <OnboardingPage /> }],
  },
  {
    element: <PrivateRoute />,
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/electricity', element: <ElectricityPage /> },
      { path: '/water', element: <WaterPage /> },
      { path: '/analytics', element: <AnalyticsPage /> },
      { path: '/emission-factors', element: <EmissionFactorsPage /> },
      { path: '/reports', element: <ReportsPage /> },
      { path: '/settings', element: <SettingsPage /> },
    ],
  },
  { path: '/forbidden', element: <ForbiddenPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
