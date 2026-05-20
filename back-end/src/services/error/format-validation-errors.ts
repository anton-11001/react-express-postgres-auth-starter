import type { ZodError } from "zod";

export type ValidationErrorResponse = Record<string, string>;

export const formatValidationErrors = (
  error: ZodError,
): ValidationErrorResponse =>
  error.issues.reduce<ValidationErrorResponse>((errors, issue) => {
    const field = issue.path.join(".") || "body";

    errors[field] = issue.message;

    return errors;
  }, {});
