import type { ApiError } from "@/errors/index.js";

import { logger } from "@/config/logger.js";

import { normalizeLogError } from "./normalize-log-error.js";

interface LogApiErrorContext {
  method: string;
  path: string;
  statusCode: number;
}

export const logApiError = (
  error: ApiError,
  context: LogApiErrorContext,
): void => {
  const logContext = {
    err: normalizeLogError(error),
    method: context.method,
    path: context.path,
    statusCode: context.statusCode,
  };

  if (error.isOperational) {
    logger.warn(logContext, "Operational API warning");
    return;
  }

  logger.error(logContext, "Non-operational API error");
};
