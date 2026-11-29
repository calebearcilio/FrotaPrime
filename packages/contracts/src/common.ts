import { z } from "zod";

export const apiFieldErrorSchema = z.object({
  field: z.union([z.string(), z.number()]).optional(),
  description: z.string().optional(),
});

export const apiErrorResponseSchema = z.object({
  message: z.string().optional(),
  errors: z.array(apiFieldErrorSchema).optional(),
});

export type ApiFieldError = z.infer<typeof apiFieldErrorSchema>;
export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>;
