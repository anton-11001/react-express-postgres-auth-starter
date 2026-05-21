import type { Request } from "express";
import type { ParamsDictionary, Query } from "express-serve-static-core";

export interface AuthenticatedUser {
  email: string;
  id: string;
}

export interface AuthTokenPayload {
  email: string;
  sub: string;
}

export type AuthenticatedRequest<
  RequestBody = unknown,
  Params = ParamsDictionary,
  ResponseBody = unknown,
  RequestQuery = Query,
  Locals extends Record<string, unknown> = Record<string, unknown>,
> = Request<Params, ResponseBody, RequestBody, RequestQuery, Locals> & {
  user: AuthenticatedUser;
};
