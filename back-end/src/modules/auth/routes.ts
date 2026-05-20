import { Router } from "express";

import {
  authMiddleware,
  authRateLimitMiddleware,
  validate,
} from "@/middlewares/index.js";
import { asyncHandler } from "@/utils/index.js";

import {
  loginController,
  logoutController,
  meController,
  refreshController,
  registerController,
} from "./controllers/index.js";
import {
  loginSchema,
  logoutSchema,
  refreshSchema,
  registerSchema,
} from "./validation.js";

export const authRouter = Router();

authRouter.post(
  "/register",
  authRateLimitMiddleware,
  validate(registerSchema),
  asyncHandler(registerController),
);

authRouter.post(
  "/login",
  authRateLimitMiddleware,
  validate(loginSchema),
  asyncHandler(loginController),
);

authRouter.post(
  "/refresh",
  authRateLimitMiddleware,
  validate(refreshSchema),
  asyncHandler(refreshController),
);

authRouter.post(
  "/logout",
  validate(logoutSchema),
  asyncHandler(logoutController),
);

authRouter.get("/me", authMiddleware, asyncHandler(meController));
