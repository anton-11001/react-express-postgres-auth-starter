import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import {
  getRefreshTokenCookieOptions,
  REFRESH_TOKEN_COOKIE_NAME,
} from "../services/cookie-options.js";
import { deleteCurrentUser } from "../services/index.js";

export const deleteMeController = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const userId = request.user?.id;

  if (!userId) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, "Missing required info", {
      logMessage: "Missing user ID in request",
    });
  }

  await deleteCurrentUser(userId);

  response.clearCookie(
    REFRESH_TOKEN_COOKIE_NAME,
    getRefreshTokenCookieOptions(),
  );

  response.status(STATUS_CODES.OK).json({
    message: "Account deleted",
  });
};
