export const normalizeLogError = (
  error: unknown,
): Error | { message: string; thrownValue: unknown } => {
  if (error instanceof Error) {
    return error;
  }

  return {
    message: "Non-error value thrown",
    thrownValue:
      typeof error === "object" && error !== null
        ? Object.prototype.toString.call(error)
        : error,
  };
};
