import { Router } from "express";
import { validateBody, validateParams, validateQuery } from "../../common/middlewares/validate.js";
import * as projectController from "./project.controller.js";
import {
  createProjectSchema,
  updateProjectSchema,
  projectIdParamSchema,
  listProjectsQuerySchema,
} from "./project.validation.js";

const router = Router();

router.post(
  "/",
  validateBody(createProjectSchema.shape.body),
  projectController.create
);

router.get(
  "/",
  validateQuery(listProjectsQuerySchema),
  projectController.list
);

router.get(
  "/:projectId",
  validateParams(projectIdParamSchema),
  projectController.getById
);

router.patch(
  "/:projectId",
  validateParams(projectIdParamSchema),
  validateBody(updateProjectSchema.shape.body),
  projectController.update
);

router.delete(
  "/:projectId",
  validateParams(projectIdParamSchema),
  projectController.remove
);

export const projectRouter = router;
