import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";
import {
  deleteExpiredRefreshTokens,
  deleteRefreshTokenByHash,
  findRefreshTokenByHash,
} from "@/modules/auth/models/index.js";
import { hashToken, verifyRefreshToken } from "@/utils/index.js";

import type { AuthResponse } from "../types/auth.js";

import { findUserById } from "../models/user/index.js";
import { createAuthResponse } from "./create-auth-response.js";

export const refreshAccessToken = async (
  refreshToken: string,
): Promise<AuthResponse> => {
  const payload = verifyRefreshToken(refreshToken);
  const tokenHash = hashToken(refreshToken);
  const tokenRecord = await findRefreshTokenByHash(tokenHash);

  if (tokenRecord === null || tokenRecord.expiresAt.getTime() <= Date.now()) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
      logMessage: "Invalid or expired refresh token",
    });
  }

  const user = await findUserById(payload.sub);

  if (!user) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
      logMessage: "User not found for the given refresh token",
    });
  }

  await deleteRefreshTokenByHash(tokenHash);
  await deleteExpiredRefreshTokens();

  return createAuthResponse(user);
};
