import { LoginForm } from '@/features/auth';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
