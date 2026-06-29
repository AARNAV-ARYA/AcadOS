import { AppError } from "./AppError";

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication credentials are invalid or missing") {
    super(message, 401, "UNAUTHORIZED");
  }
}
