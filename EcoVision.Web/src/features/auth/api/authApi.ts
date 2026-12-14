import { API_ENDPOINTS } from '@/shared/api/endpoints';
import { httpClient } from '@/shared/api/httpClient';
import type { AuthUser } from '@/shared/types';
import type {
  ForgotPasswordValues,
  LoginValues,
  RegisterValues,
  VerifyEmailValues,
} from '../schemas/authSchemas';

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export const authApi = {
  async login(values: LoginValues): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>(API_ENDPOINTS.auth.login, values);
    return data;
  },

  async register(values: RegisterValues): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>(API_ENDPOINTS.auth.register, values);
    return data;
  },

  async verifyEmail(values: VerifyEmailValues): Promise<{ verified: boolean }> {
    const { data } = await httpClient.post<{ verified: boolean }>(
      API_ENDPOINTS.auth.verifyEmail,
      values,
    );
    return data;
  },

  async requestPasswordReset(values: ForgotPasswordValues): Promise<{ sent: boolean }> {
    const { data } = await httpClient.post<{ sent: boolean }>(
      API_ENDPOINTS.auth.passwordResetRequest,
      values,
    );
    return data;
  },

  async logout(): Promise<void> {
    await httpClient.post(API_ENDPOINTS.auth.logout);
  },
};
