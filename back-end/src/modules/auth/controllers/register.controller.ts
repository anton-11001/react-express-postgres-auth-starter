import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import type { RegisterInput } from "../validation.js";

import {
  getRefreshTokenCookieOptions,
  REFRESH_TOKEN_COOKIE_NAME,
} from "../services/cookie-options.js";
import { registerUser } from "../services/index.js";

type RegisterRequest = Request<object, object, RegisterInput>;

export const registerController = async (
  request: RegisterRequest,
  response: Response,
): Promise<void> => {
  const authResponse = await registerUser(request.body);

  response.cookie(
    REFRESH_TOKEN_COOKIE_NAME,
    authResponse.refreshToken,
    getRefreshTokenCookieOptions(),
  );

  response.status(STATUS_CODES.CREATED).json({
    accessToken: authResponse.accessToken,
    user: authResponse.user,
  });
};
