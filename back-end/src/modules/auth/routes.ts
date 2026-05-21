import { Router } from "express";

import {
  authMiddleware,
  authRateLimitMiddleware,
  validate,
} from "@/middlewares/index.js";

import {
  deleteMeController,
  loginController,
  logoutController,
  meController,
  refreshController,
  registerController,
  updateMeController,
} from "./controllers/index.js";
import {
  loginSchema,
  logoutSchema,
  refreshSchema,
  registerSchema,
  updateMeSchema,
} from "./validation.js";

export const authRouter = Router();

authRouter.post(
  "/register",
  authRateLimitMiddleware,
  validate(registerSchema),
  registerController,
);

authRouter.post(
  "/login",
  authRateLimitMiddleware,
  validate(loginSchema),
  loginController,
);

authRouter.post(
  "/refresh",
  authRateLimitMiddleware,
  validate(refreshSchema),
  refreshController,
);

authRouter.post(
  "/logout",
  validate(logoutSchema),
  logoutController,
);

authRouter.get("/me", authMiddleware, meController);

authRouter.patch(
  "/me",
  authMiddleware,
  validate(updateMeSchema),
  updateMeController,
);

authRouter.delete("/me", authMiddleware, deleteMeController);
