import { AuthService as ApiAuthService, SignInPayload, SignUpPayload } from "@/services/api/auth.service";

export const AuthService = {
  signIn: async (payload: SignInPayload) => ApiAuthService.signIn(payload),
  signUp: async (payload: SignUpPayload) => ApiAuthService.signUp(payload),
  requestPasswordReset: async (email: string) => ApiAuthService.requestPasswordReset(email),
  resetPassword: async (token: string, password: string) => ApiAuthService.resetPassword(token, password),
};
