import jwt from "jsonwebtoken";

import type { AuthTokenPayload } from "@/types/index.js";

import { STATUS_CODES, logger } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";
import { authTokenPayloadSchema } from "@/modules/auth/validation.js";

export const verifyToken = (
  token: string,
  secret: string,
): AuthTokenPayload => {
  try {
    return authTokenPayloadSchema.parse(jwt.verify(token, secret));
  } catch (error) {
    logger.warn({ err: error }, "Token verification failed");

    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized");
  }
};
