import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import { AppShell } from '@/shared/layout/AppShell';

export function PublicRoute() {
  const { accessToken, user } = useAuthStore();
  if (accessToken && user) {
    if (!user.emailVerified) return <Navigate to="/verify-email" replace />;
    if (!user.hasEstablishment) return <Navigate to="/onboarding" replace />;
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export function AuthFlowRoute({ step }: { step: 'verify' | 'onboarding' }) {
  const { accessToken, user } = useAuthStore();
  if (!accessToken || !user) {
    return <Navigate to="/login" replace />;
  }
  if (step === 'verify' && user.emailVerified) {
    return <Navigate to={user.hasEstablishment ? '/' : '/onboarding'} replace />;
  }
  if (step === 'onboarding' && !user.emailVerified) {
    return <Navigate to="/verify-email" replace />;
  }
  if (step === 'onboarding' && user.hasEstablishment) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export function PrivateRoute() {
  const { accessToken, user } = useAuthStore();
  if (!accessToken || !user) {
    return <Navigate to="/login" replace />;
  }
  if (!user.emailVerified) {
    return <Navigate to="/verify-email" replace />;
  }
  if (!user.hasEstablishment) {
    return <Navigate to="/onboarding" replace />;
  }
  if (user.role !== 'Admin') {
    return <Navigate to="/forbidden" replace />;
  }
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
