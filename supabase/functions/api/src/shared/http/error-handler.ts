import { AppError } from "./app-error.ts";
import { errorResponse } from "./json-response.ts";

export function errorHandler(error: unknown): Response {
  if (error instanceof AppError) {
    return errorResponse(error.statusCode, error.message, error.details);
  }

  console.error("Unhandled error", error);

  return errorResponse(500, "Internal server error");
}
