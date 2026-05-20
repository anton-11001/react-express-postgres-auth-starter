import type { NextFunction, Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";
import { verifyAccessToken } from "@/utils/index.js";

export const authMiddleware = (
  request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  const authorizationHeader = request.header("Authorization");

  if (authorizationHeader === undefined) {
    next(
      new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
        logMessage:
          "Missing access token. Authorization header is not present in the request.",
      }),
    );
    return;
  }

  const parts = authorizationHeader.split(" ");

  const [scheme, token] = parts;

  if (parts.length !== 2 || scheme !== "Bearer" || token.length === 0) {
    next(
      new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
        logMessage:
          "Invalid access token format. Expected format: 'Bearer <token>'.",
      }),
    );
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
