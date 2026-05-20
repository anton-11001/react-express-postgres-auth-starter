import jwt from "jsonwebtoken";

import type { AuthTokenPayload } from "@/types/index.js";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";
import { authTokenPayloadSchema } from "@/modules/auth/validation.js";

export const verifyToken = (
  token: string,
  secret: string,
): AuthTokenPayload => {
  try {
    return authTokenPayloadSchema.parse(jwt.verify(token, secret));
  } catch (error) {
    throw new ApiError(STATUS_CODES.UNAUTHORIZED, "Unauthorized", {
      cause: error,
      logMessage: "Token verification failed",
    });
  }
};
