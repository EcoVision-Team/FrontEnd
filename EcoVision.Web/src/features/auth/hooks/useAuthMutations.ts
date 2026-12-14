import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import { authApi } from '../api/authApi';
import type {
  ForgotPasswordValues,
  LoginValues,
  RegisterValues,
  VerifyEmailValues,
} from '../schemas/authSchemas';

export function useLoginMutation() {
  const setSession = useAuthStore((s) => s.setSession);
  return useMutation({
    mutationFn: (values: LoginValues) => authApi.login(values),
    onSuccess: (data, variables) => {
      setSession({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: data.user,
        rememberMe: variables.rememberMe,
      });
    },
  });
}

export function useRegisterMutation() {
  const setSession = useAuthStore((s) => s.setSession);
  return useMutation({
    mutationFn: (values: RegisterValues) => authApi.register(values),
    onSuccess: (data) => {
      setSession({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        user: data.user,
        rememberMe: true,
      });
    },
  });
}

export function useVerifyEmailMutation() {
  const updateUser = useAuthStore((s) => s.updateUser);
  return useMutation({
    mutationFn: (values: VerifyEmailValues) => authApi.verifyEmail(values),
    onSuccess: () => {
      updateUser({ emailVerified: true });
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: (values: ForgotPasswordValues) => authApi.requestPasswordReset(values),
  });
}
