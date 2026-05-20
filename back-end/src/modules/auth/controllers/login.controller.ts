import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import type { LoginInput } from "../validation.js";

import {
  getRefreshTokenCookieOptions,
  REFRESH_TOKEN_COOKIE_NAME,
} from "../services/cookie-options.js";
import { loginUser } from "../services/index.js";

type LoginRequest = Request<object, object, LoginInput>;

export const loginController = async (
  request: LoginRequest,
  response: Response,
): Promise<void> => {
  const authResponse = await loginUser(request.body);

  response.cookie(
    REFRESH_TOKEN_COOKIE_NAME,
    authResponse.refreshToken,
    getRefreshTokenCookieOptions(),
  );

  response.status(STATUS_CODES.OK).json({
    accessToken: authResponse.accessToken,
    user: authResponse.user,
  });
};
