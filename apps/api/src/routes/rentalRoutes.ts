import { Router } from "express";
import { createRentalSchema } from "@frota-prime/contracts";
import rentalController from "../controllers/rentalController";
import { authValidate } from "../middlewares/authValidation";
import { bodyValidate } from "../middlewares/schemaValidation";

const rentalRoutes: Router = Router();

rentalRoutes.get("/locacoes", authValidate, rentalController.list);
rentalRoutes.post(
  "/locacoes",
  authValidate,
  bodyValidate(createRentalSchema),
  rentalController.create,
);
rentalRoutes.patch(
  "/locacoes/:id/finalizar",
  authValidate,
  rentalController.finalize,
);

export default rentalRoutes;
