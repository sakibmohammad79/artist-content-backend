import { Router } from "express";
import { UserRoutes } from "../app/module/user/user.route";
import { AuthRoutes } from "../app/module/auth/auth.route";
import { ContentRoutes } from "../app/module/content/content.route";
import { MetricRoutes } from "../app/module/metrics/metrics.route";

const router = Router();

const moduleRoutes = [
  {
    path: "/auth",
    route: AuthRoutes,
  },
  {
    path: "/user",
    route: UserRoutes,
  },
  {
    path: "/content",
    route: ContentRoutes,
  },
  {
    path: "/metrics",
    route: MetricRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
