import { AppError } from "./AppError";

export class ApiError extends AppError {
  constructor(message: string, statusCode = 400, code = "API_ERROR", details?: unknown) {
    super(message, statusCode, code, details);
  }
}
