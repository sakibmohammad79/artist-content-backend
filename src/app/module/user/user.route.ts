import { Router } from "express";
import { roleGuard } from "../../middlewares/roleGuard";
import { Role } from "@prisma/client";
import { UserController } from "./user.controller";
import { authGuard } from "../../middlewares/authGuard";

const router = Router();

router.post(
  "/",
  // roleGuard([Role.ADMIN, Role.ARTIST]),
  UserController.createUsers
);

router.get(
  "/",
  // authGuard, roleGuard([Role.ADMIN]),
  UserController.getAllUsers
);

router.get("/", authGuard, roleGuard([Role.ADMIN]), UserController.getAllAdmin);

router.get(
  "/",
  authGuard,
  roleGuard([Role.ADMIN]),
  UserController.getAllArtist
);

router.patch("/:id", authGuard, UserController.updateUser);

router.patch(
  "/enable/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  UserController.enableUser
);

router.patch(
  "/disable/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  UserController.disableUser
);

router.patch(
  "/soft-delete/:id",
  authGuard,
  roleGuard([Role.ADMIN]),
  UserController.softDeleteUser
);

export const UserRoutes = router;
