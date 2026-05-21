import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import { findUserById } from "../models/user/index.js";
import { toUserDto } from "../user-dto.js";

type UserDto = ReturnType<typeof toUserDto>;

export const getCurrentUser = async (userId: string): Promise<UserDto> => {
  const user = await findUserById(userId);

  if (user === null) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found", {
      logMessage: `User with ID ${userId} not found`,
    });
  }

  return toUserDto(user);
};
