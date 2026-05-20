export const isErrorStatusCode = (statusCode: number): boolean =>
  Number.isInteger(statusCode) && statusCode >= 400 && statusCode <= 599;
