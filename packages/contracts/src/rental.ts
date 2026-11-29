import { z } from "zod";
import { vehicleSchema } from "./vehicle";

export const RENTAL_STATUS = {
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
} as const;

export const rentalStatusSchema = z.enum([
  RENTAL_STATUS.ACTIVE,
  RENTAL_STATUS.COMPLETED,
]);

export const createRentalSchema = z
  .object({
    vehicleId: z
      .number("Veículo deve ser um número")
      .int("Veículo deve ser um número inteiro")
      .positive("Veículo deve ser positivo"),
    startDate: z.coerce.date("Data de início inválida"),
    expectedReturnDate: z.coerce.date("Data prevista de devolução inválida"),
  })
  .refine((data) => data.expectedReturnDate > data.startDate, {
    message: "Data prevista de devolução deve ser posterior à data de início",
    path: ["expectedReturnDate"],
  });

export const rentalSchema = z.object({
  id: z.number().int(),
  userId: z.number().int(),
  vehicleId: z.number().int(),
  startDate: z.string(),
  expectedReturnDate: z.string(),
  returnDate: z.string().nullable(),
  totalAmount: z.number(),
  status: rentalStatusSchema,
  vehicle: vehicleSchema,
});

export type RentalStatus = z.infer<typeof rentalStatusSchema>;
export type CreateRentalData = z.infer<typeof createRentalSchema>;
export type CreateRentalInput = {
  vehicleId: number;
  startDate: string;
  expectedReturnDate: string;
};
export type Rental = z.infer<typeof rentalSchema>;
