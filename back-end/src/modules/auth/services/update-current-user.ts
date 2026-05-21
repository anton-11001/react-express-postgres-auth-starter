import type { UpdateUserInput } from "@/modules/auth/types/user.js";

import { STATUS_CODES } from "@/config/index.js";
import { ApiError } from "@/errors/index.js";

import {
  findUserByEmail,
  updateUser,
} from "../models/user/index.js";
import { toUserDto } from "../user-dto.js";

type UserDto = ReturnType<typeof toUserDto>;

export const updateCurrentUser = async (
  userId: string,
  input: UpdateUserInput,
): Promise<UserDto> => {
  const existingUser = await findUserByEmail(input.email);

  if (existingUser !== null && existingUser.id !== userId) {
    throw new ApiError(STATUS_CODES.CONFLICT, "Email is already used", {
      logMessage: `Email ${input.email} is already used`,
    });
  }

  const user = await updateUser(userId, input);

  if (user === null) {
    throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found", {
      logMessage: `User with ID ${userId} not found`,
    });
  }

  return toUserDto(user);
};
