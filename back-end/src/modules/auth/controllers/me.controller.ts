import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import { getCurrentUser } from "../services/index.js";

export const meController = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const userId = request.user?.id;

  if (!userId) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, "Missing required info", {
      logMessage: "Missing user ID in request",
    });
  }

  const user = await getCurrentUser(userId);

  response.status(STATUS_CODES.OK).json({
    user,
  });
};
