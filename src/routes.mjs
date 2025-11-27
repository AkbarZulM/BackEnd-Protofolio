import { Router } from "express";
import { register, login } from "./modules/auth/auth.controller.mjs";
import {
  registerValidation,
  loginValidation,
} from "./modules/auth/auth.validation.mjs";
import projectRoutes from "./modules/projects/project.routes.mjs";

const router = Router();

router.post("/api/auth/register", registerValidation, register);
router.get("/api/auth/login", loginValidation, login);

// mount project routes
router.use(projectRoutes);

export default router;
