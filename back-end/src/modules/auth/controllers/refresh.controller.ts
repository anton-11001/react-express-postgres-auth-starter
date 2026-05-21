import type { Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import type { RefreshTokenRequest } from "../types/auth.js";

import {
  getRefreshTokenCookieOptions,
  REFRESH_TOKEN_COOKIE_NAME,
} from "../services/cookie-options.js";
import { getRefreshTokenFromRequest } from "../services/get-refresh-token-from-request.js";
import { refreshAccessToken } from "../services/index.js";

export const refreshController = async (
  request: RefreshTokenRequest,
  response: Response,
): Promise<void> => {
  const refreshToken = getRefreshTokenFromRequest(request);

  const authResponse = await refreshAccessToken(refreshToken);

  response.cookie(
    REFRESH_TOKEN_COOKIE_NAME,
    authResponse.refreshToken,
    getRefreshTokenCookieOptions(),
  );

  response.status(STATUS_CODES.OK).json({
    accessToken: authResponse.accessToken,
  });
};
