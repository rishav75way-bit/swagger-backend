import { Router } from "express";
import { projectRouter } from "../features/project/project.router.js";
import { endpointRouter } from "../features/endpoint/endpoint.router.js";
import { scanRouter } from "../features/scan/scan.router.js";
import { analysisRouter } from "../features/analysis/analysis.router.js";
import { documentationRouter } from "../features/documentation/documentation.router.js";

const router = Router();

router.use("/projects", projectRouter);
router.use("/endpoints", endpointRouter);
router.use("/scans", scanRouter);
router.use("/analysis", analysisRouter);
router.use("/documentation", documentationRouter);

export const appRouter = router;
