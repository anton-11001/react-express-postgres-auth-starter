import type { NextFunction, Request, Response } from "express";
import type { ParamsDictionary } from "express-serve-static-core";

interface RequestValidationData {
  body?: unknown;
  params?: ParamsDictionary;
  query?: Request["query"];
}

interface RequestSchema<T extends RequestValidationData = RequestValidationData> {
  parse(data: RequestValidationData): T;
}

export const validate =
  <T extends RequestValidationData>(schema: RequestSchema<T>) =>
  (request: Request, _response: Response, next: NextFunction): void => {
    const parsedData: T = schema.parse({
      body: request.body,
      params: request.params,
      query: request.query,
    });

    request.body = parsedData.body ?? {};
    request.params = parsedData.params ?? {};
    request.query = parsedData.query ?? {};

    next();
  };
