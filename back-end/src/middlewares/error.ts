import type { NextFunction, Request, Response } from "express";

import { ZodError } from "zod";

import { logger } from "@/config/logger.js";
import { STATUS_CODES } from "@/config/status-codes.js";
import { ApiError } from "@/errors/index.js";

import {
  formatValidationErrors,
  isErrorStatusCode,
  normalizeLogError,
} from "@/services/error/index.js";

export const errorMiddleware = (
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
): void => {
  if (response.headersSent) {
    logger.error(
      {
        err: normalizeLogError(error),
        method: request.method,
        path: request.originalUrl,
      },
      "Error occurred after response headers were sent",
    );

    next(error);
    return;
  }

  if (error instanceof ZodError) {
    response.status(STATUS_CODES.BAD_REQUEST).json({
      errors: formatValidationErrors(error),
      message: "Validation error",
    });

    return;
  }

  if (error instanceof ApiError) {
    const logLevel = error.isOperational ? "warn" : "error";

    const statusCode =
      error.isOperational && isErrorStatusCode(error.statusCode)
        ? error.statusCode
        : STATUS_CODES.INTERNAL_SERVER_ERROR;

    const message = error.isOperational
      ? error.message
      : "Internal server error";

    logger[logLevel](
      {
        err: error,
        method: request.method,
        path: request.originalUrl,
        statusCode,
      },
      "API error",
    );

    response.status(statusCode).json({
      message,
    });

    return;
  }

  logger.error(
    {
      err: normalizeLogError(error),
      method: request.method,
      path: request.originalUrl,
    },
    "Unexpected error",
  );

  response.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
    message: "Internal server error",
  });
};
