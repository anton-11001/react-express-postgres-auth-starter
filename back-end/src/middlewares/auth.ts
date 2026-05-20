import type { NextFunction, Request, Response } from "express";

import { STATUS_CODES, logger } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";
import { verifyAccessToken } from "@/utils/index.js";

export const authMiddleware = (
  request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  const authorizationHeader = request.header("Authorization");

  if (authorizationHeader === undefined) {
    logger.error(
      "Missing access token. Authorization header is not present in the request.",
    );

    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized");
  }

  const parts = authorizationHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer" || parts[1].length === 0) {
    logger.error(
      "Invalid access token format. Expected format: 'Bearer <token>'.",
    );

    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized");
  }

  const payload = verifyAccessToken(parts[1]);

  request.user = {
    email: payload.email,
    id: payload.sub,
  };

  next();
};
