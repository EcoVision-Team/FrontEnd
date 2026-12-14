import { EstablishmentForm } from '@/features/establishment';
import { AuthLayout } from '@/shared/layout/AuthLayout';

export function OnboardingPage() {
  return (
    <AuthLayout wide>
      <EstablishmentForm mode="onboarding" />
    </AuthLayout>
  );
}
