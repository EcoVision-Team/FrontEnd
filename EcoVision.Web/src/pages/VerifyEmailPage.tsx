import { CodeInput } from '@/features/auth';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export function VerifyEmailPage() {
  return (
    <AuthLayout wide>
      <CodeInput />
    </AuthLayout>
  );
}
