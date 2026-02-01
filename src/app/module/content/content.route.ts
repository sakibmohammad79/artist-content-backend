import { Router } from "express";
import { roleGuard } from "../../middlewares/roleGuard";
import { Role } from "@prisma/client";
import { ContentController } from "./content.controller";
import { authGuard } from "../../middlewares/authGuard";

const router = Router();

router.post(
  "/",
  authGuard,
  roleGuard([Role.ARTIST]),
  ContentController.createContent
);

router.get(
  "/my-content",
  authGuard,
  roleGuard([Role.ARTIST]),
  ContentController.getMyContent
);

router.get(
  "/",
  authGuard,
  roleGuard([Role.ADMIN]),
  ContentController.getAllContent
);

router.patch(
  "/update-status/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  ContentController.updateContentStatus
);

router.patch(
  "/update-metrics/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  ContentController.updateContentMetrics
);

router.delete(
  "/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  ContentController.deleteContent
);

export const ContentRoutes = router;
