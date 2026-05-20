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

    next(new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized"));
    return;
  }

  const parts = authorizationHeader.split(" ");

  const [scheme, token] = parts;

  if (parts.length !== 2 || scheme !== "Bearer" || token.length === 0) {
    logger.error(
      "Invalid access token format. Expected format: 'Bearer <token>'.",
    );

    next(new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized"));
    return;
  }

  try {
    const payload = verifyAccessToken(token);

    request.user = {
      email: payload.email,
      id: payload.sub,
    };

    next();
  } catch (error) {
    next(error);
  }
};
