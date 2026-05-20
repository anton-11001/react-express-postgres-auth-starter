import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import type { UpdateMeInput } from "../validation.js";

import { updateCurrentUser } from "../services/index.js";

export const updateMeController = async (
  request: Request<object, object, UpdateMeInput>,
  response: Response,
): Promise<void> => {
  const userId = request.user?.id;

  if (!userId) {
    throw new ApiError(STATUS_CODES.BAD_REQUEST, "Missing required info", {
      logMessage: "Missing user ID in request",
    });
  }

  const user = await updateCurrentUser(userId, request.body);

  response.status(STATUS_CODES.OK).json({
    user,
  });
};
