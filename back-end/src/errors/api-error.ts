interface ApiErrorOptions {
  cause?: unknown;
  isOperational?: boolean;
  logMessage?: string;
}

export class ApiError extends Error {
  public readonly isOperational: boolean;

  public readonly logMessage?: string;

  public readonly statusCode: number;

  public constructor(
    statusCode: number,
    message: string,
    options: ApiErrorOptions = {},
  ) {
    super(message, { cause: options.cause });

    this.isOperational = options.isOperational ?? true;
    this.logMessage = options.logMessage;
    this.statusCode = statusCode;
  }
}
