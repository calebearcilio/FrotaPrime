import { z } from "zod";
import { publicUserSchema } from "./user";
import type { AuthUser } from "./user";

export const loginSchema = z.object({
  email: z.email("E-mail inválido").min(1, "E-mail é obrigatório"),
  password: z
    .string("Senha inválida")
    .min(1, "Senha é obrigatória")
    .min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export const signupSchema = loginSchema.extend({
  name: z
    .string("Nome inválido")
    .min(2, "Nome deve ter pelo menos 2 caracteres"),
  confirmPassword: z
    .string("Confirmação de senha inválida")
    .min(1, "Confirmação de senha é obrigatória")
    .min(6, "Confirmação de senha deve ter pelo menos 6 caracteres"),
});

export const authResponseSchema = z.object({
  data: publicUserSchema,
  token: z.string(),
  message: z.string(),
});

export const authSessionSchema = z.object({
  user: publicUserSchema,
  token: z.string(),
});

export type AuthLoginData = z.infer<typeof loginSchema>;
export type AuthSignupData = z.infer<typeof signupSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type AuthSession = {
  user: AuthUser;
  token: string;
};
export type TokenPayload = {
  id: number;
  email: string;
};
