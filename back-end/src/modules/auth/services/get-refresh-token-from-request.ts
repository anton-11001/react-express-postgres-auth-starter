import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import type { RefreshTokenRequest } from "../types.js";

import { REFRESH_TOKEN_COOKIE_NAME } from "./cookie-options.js";

export const getRefreshTokenFromRequest = (
  request: RefreshTokenRequest,
): string => {
  const refreshToken =
    request.cookies[REFRESH_TOKEN_COOKIE_NAME] ?? request.body?.refreshToken;

  if (refreshToken === undefined || refreshToken.length === 0) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
      logMessage: "No refresh token found in request",
    });
  }

  return refreshToken;
};
