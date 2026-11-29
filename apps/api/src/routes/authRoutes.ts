import { Router } from "express";
import { loginSchema, signupSchema } from "@frota-prime/contracts";
import authController from "../controllers/authController";
import { bodyValidate } from "../middlewares/schemaValidation";

const authRoutes: Router = Router();

authRoutes.post("/auth/login", bodyValidate(loginSchema), authController.login);

authRoutes.post("/auth/cadastro", bodyValidate(signupSchema), authController.signup);

export default authRoutes;