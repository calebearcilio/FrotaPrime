import { NextFunction, Request, Response } from "express";
import { ApiErrorResponse } from "@frota-prime/contracts";
import { ApiError } from "../errors/ApiError";

export const globalErrorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ApiError) {
    const body: ApiErrorResponse = {
      message: error.message,
    };
    return res.status(error.statusCode).json(body);
  }

  console.log(error);
  const body: ApiErrorResponse = {
    message: "Erro interno do servidor",
  };
  return res.status(500).json(body);
};
