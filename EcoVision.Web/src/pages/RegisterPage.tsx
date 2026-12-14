import { RegisterForm } from '@/features/auth';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}
