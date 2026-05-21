import type { UserRow } from "./types/user.js";

export interface UserDto {
  email: string;
  firstName: string;
  id: string;
  lastName: string;
}

export const toUserDto = (user: UserRow): UserDto => ({
  email: user.email,
  firstName: user.firstName,
  id: user.id,
  lastName: user.lastName,
});
