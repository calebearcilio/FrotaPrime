import { NextFunction, Request, Response } from "express";
import { ApiErrorResponse } from "@frota-prime/contracts";
import z, { ZodError } from "zod";

const formatValidationError = (
  message: string,
  error: ZodError,
): ApiErrorResponse => ({
  message,
  errors: error.issues.map((err) => {
    const field = err.path[0];
    return {
      field: typeof field === "symbol" ? String(field) : field,
      description: err.message,
    };
  }),
});

export const bodyValidate =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req.body);
      req.body = parsed;
      next();
    } catch (error: unknown) {
      if (error instanceof ZodError && error.issues) {
        return res
          .status(400)
          .json(formatValidationError("Dados do body inválidos", error));
      }

      next(error);
    }
  };

export const queryValidate =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.query);
      next();
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        return res
          .status(400)
          .json(
            formatValidationError("Parâmetros de consulta inválidos", error),
          );
      }

      next(error);
    }
  };
