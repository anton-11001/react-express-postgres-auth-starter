import type { Request, Response } from "express";

import { STATUS_CODES } from "@/config/index.js";

import { getCurrentUser } from "../services/index.js";

export const meController = async (
  request: Request,
  response: Response,
): Promise<void> => {
  const user = await getCurrentUser(request.user.id);

  response.status(STATUS_CODES.OK).json({
    user,
  });
};
