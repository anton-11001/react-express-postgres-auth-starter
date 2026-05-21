import type { Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import type { RefreshTokenRequest } from "../types/auth.js";

import {
  getRefreshTokenCookieOptions,
  REFRESH_TOKEN_COOKIE_NAME,
} from "../services/cookie-options.js";
import { getRefreshTokenFromRequest } from "../services/get-refresh-token-from-request.js";
import { logoutUser } from "../services/index.js";

export const logoutController = async (
  request: RefreshTokenRequest,
  response: Response,
): Promise<void> => {
  const refreshToken = getRefreshTokenFromRequest(request);

  await logoutUser(refreshToken);

  response.clearCookie(
    REFRESH_TOKEN_COOKIE_NAME,
    getRefreshTokenCookieOptions(),
  );

  response.status(STATUS_CODES.OK).json({
    message: "Logged out",
  });
};
