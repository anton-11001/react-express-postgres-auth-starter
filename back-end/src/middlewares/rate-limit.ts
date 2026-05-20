import { rateLimit } from "express-rate-limit";

import { STATUS_CODES } from "@/config/index.js";

export const authRateLimitMiddleware = rateLimit({
  legacyHeaders: false,
  limit: 10,
  message: {
    message: "Too many authentication attempts. Please try again later.",
  },
  standardHeaders: "draft-7",
  statusCode: STATUS_CODES.TOO_MANY_REQUESTS,
  windowMs: 15 * 60 * 1000,
});
