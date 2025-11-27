import { Router } from "express";
import { upload } from "../../utils/multer.mjs";
import {
  createProject,
  getAllProjects,
  updateProject,
  deleteProject,
} from "./project.controller.mjs";
import { authGuard } from "../../middlewares/auth.middleware.mjs";

const router = Router();

router.post(
  "/api/projects",
  authGuard,
  upload.single("thumbnail"),
  createProject
);

// /api/projects?page=1&limit=6
router.get("/api/projects", getAllProjects);

router.put(
  "/api/projects/:id",
  authGuard,
  upload.single("thumbnail"),
  updateProject
);

router.delete("/api/projects/:id", authGuard, deleteProject);

export default router;
