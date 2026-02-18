import { Router } from "express";
import { validateBody, validateParams, validateQuery } from "../../common/middlewares/validate.js";
import * as endpointController from "./endpoint.controller.js";
import {
  createEndpointSchema,
  updateEndpointSchema,
  endpointIdParamSchema,
  projectIdParamSchema,
  listEndpointsQuerySchema,
} from "./endpoint.validation.js";

const router = Router();

router.post(
  "/",
  validateBody(createEndpointSchema.shape.body),
  endpointController.create
);

router.get(
  "/project/:projectId",
  validateParams(projectIdParamSchema),
  validateQuery(listEndpointsQuerySchema),
  endpointController.listByProject
);

router.get(
  "/:endpointId",
  validateParams(endpointIdParamSchema),
  endpointController.getById
);

router.patch(
  "/:endpointId",
  validateParams(endpointIdParamSchema),
  validateBody(updateEndpointSchema.shape.body),
  endpointController.update
);

router.delete(
  "/:endpointId",
  validateParams(endpointIdParamSchema),
  endpointController.remove
);

export const endpointRouter = router;
