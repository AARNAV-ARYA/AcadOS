import { describe, it, expect } from "vitest";
import { AppError, ApiError, ValidationError, NotFoundError } from "@/lib/errors";
import { colors } from "@/design-system/colors";
import { validatePayload, z } from "@/lib/validation";

describe("AcadOS Custom Errors", () => {
  it("should create AppError with default values", () => {
    const err = new AppError("test error");
    expect(err.message).toBe("test error");
    expect(err.statusCode).toBe(500);
    expect(err.code).toBe("INTERNAL_ERROR");
  });

  it("should subclass AppError correctly", () => {
    const apiErr = new ApiError("api error", 400);
    expect(apiErr.statusCode).toBe(400);
    expect(apiErr.code).toBe("API_ERROR");

    const valErr = new ValidationError("val error");
    expect(valErr.statusCode).toBe(422);
    expect(valErr.code).toBe("VALIDATION_ERROR");

    const notFound = new NotFoundError();
    expect(notFound.statusCode).toBe(404);
  });
});

describe("AcadOS Design System", () => {
  it("should contain colors matching the specifications", () => {
    expect(colors.dark.background).toBe("#09090B");
    expect(colors.dark.card).toBe("#18181B");
    expect(colors.brand.primary).toBe("#2563EB");
  });
});

describe("AcadOS Validation Layer", () => {
  it("should validate valid data payloads and return clean data", () => {
    const schema = z.object({
      id: z.string(),
      age: z.number(),
    });

    const input = { id: "user-123", age: 25 };
    const output = validatePayload(schema, input);
    expect(output).toEqual(input);
  });

  it("should throw ValidationError on schema failure", () => {
    const schema = z.object({
      id: z.string(),
    });

    expect(() => validatePayload(schema, { id: 123 })).toThrow(ValidationError);
  });
});
