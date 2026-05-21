import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import { deleteUserById } from "../models/user/index.js";

export const deleteCurrentUser = async (userId: string): Promise<void> => {
  const wasDeleted = await deleteUserById(userId);

  if (!wasDeleted) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found", {
      logMessage: `User with ID ${userId} not found`,
    });
  }
};
