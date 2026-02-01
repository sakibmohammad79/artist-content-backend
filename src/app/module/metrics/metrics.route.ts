import { Router } from "express";
import { roleGuard } from "../../middlewares/roleGuard";
import { authGuard } from "../../middlewares/authGuard";
import { Role } from "@prisma/client";
import { MetricController } from "./metrics.controller";

const router = Router();

router.get(
  "/summary",
  authGuard,
  roleGuard([Role.ADMIN]),
  MetricController.getGlobalSummary
);

router.get(
  "/content/:contentId",
  authGuard,
  roleGuard([Role.ADMIN, Role.ARTIST]),
  MetricController.getMetricsByContent
);

router.post(
  "/content/:contentId",
  authGuard,
  roleGuard([Role.ADMIN]),
  MetricController.upsertMetric
);

router.delete(
  "/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  MetricController.deleteMetric
);

export const MetricRoutes = router;
