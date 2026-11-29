import { Router } from "express";
import {
  createVehicleSchema,
  listVehiclesQuerySchema,
} from "@frota-prime/contracts";
import vehicleController from "../controllers/vehicleController";
import { authValidate } from "../middlewares/authValidation";
import { bodyValidate, queryValidate } from "../middlewares/schemaValidation";

const vehicleRoutes: Router = Router();

vehicleRoutes.post(
  "/veiculos",
  authValidate,
  bodyValidate(createVehicleSchema),
  vehicleController.create,
);

vehicleRoutes.get(
  "/veiculos",
  authValidate,
  queryValidate(listVehiclesQuerySchema),
  vehicleController.list,
);

export default vehicleRoutes;