import type { ApiError } from "@/errors/index.js";

import { STATUS_CODES } from "@/config/index.js";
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
    logMessage: error.logMessage,
    method: context.method,
    path: context.path,
    statusCode: context.statusCode,
  };

  if (
    error.isOperational &&
    context.statusCode < STATUS_CODES.INTERNAL_SERVER_ERROR
  ) {
    logger.warn(logContext, "Operational API warning");
    return;
  }

  logger.error(logContext, "Non-operational API error");
};
