import type {
  AuthLoginData,
  AuthResponse,
  AuthSignupData,
} from "@frota-prime/contracts";
import { httpClient } from "../../shared";

export const authService = {
  async login(payload: AuthLoginData): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>("/auth/login", payload);
    return data;
  },

  async register(payload: AuthSignupData): Promise<AuthResponse> {
    const { data } = await httpClient.post<AuthResponse>(
      "/auth/cadastro",
      payload,
    );
    return data;
  },
};
