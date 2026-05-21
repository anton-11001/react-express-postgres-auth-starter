import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import type { UpdateMeInput } from "../validation.js";

import { updateCurrentUser } from "../services/index.js";

export const updateMeController = async (
  request: Request<object, object, UpdateMeInput>,
  response: Response,
): Promise<void> => {
  const user = await updateCurrentUser(request.user.id, request.body);

  response.status(STATUS_CODES.OK).json({
    user,
  });
};
