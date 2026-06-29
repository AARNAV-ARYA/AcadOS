import { Schema } from "zod";
import { ValidationError } from "@/lib/errors";

/**
 * Validates data against a Zod schema and throws a custom ValidationError on failure.
 * Ensures consistent validation handling throughout routes and components.
 */
export function validatePayload<T>(schema: Schema<T>, data: unknown): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    // Extract formatted errors
    const errorMap = result.error.flatten();
    throw new ValidationError("Data validation failed. Please check the required fields.", {
      fieldErrors: errorMap.fieldErrors,
      formErrors: errorMap.formErrors,
    });
  }

  return result.data;
}
