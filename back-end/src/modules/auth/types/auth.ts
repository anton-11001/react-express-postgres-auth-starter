import type { Request } from "express";

import type { UserDto } from "../user-dto.js";
import type { RefreshInput } from "../validation.js";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: UserDto;
}

export interface RefreshTokenRequest extends Request<
  object,
  object,
  RefreshInput
> {
  cookies: Partial<Record<string, string>>;
}
