import { z } from "zod";

export const userSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
});

export const publicUserSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  email: z.email(),
  createdAt: z.string(),
});

export type UserInput = z.infer<typeof userSchema>;
export type User = z.infer<typeof publicUserSchema>;
export type AuthUser = User;
