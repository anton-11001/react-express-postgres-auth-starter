import type { AuthTokenPayload } from "@/types/index.js";

import { env } from "@/config/index.js";

import { verifyToken } from "./verify-token.js";

export const verifyRefreshToken = (token: string): AuthTokenPayload =>
  verifyToken(token, env.JWT_REFRESH_SECRET);
