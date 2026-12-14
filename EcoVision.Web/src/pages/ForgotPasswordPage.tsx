import { ForgotPasswordForm } from '@/features/auth';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export function ForgotPasswordPage() {
  return (
    <AuthLayout>
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
