import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  constructor(message = "Requested resource could not be found") {
    super(message, 404, "NOT_FOUND");
  }
}
