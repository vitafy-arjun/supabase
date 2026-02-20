import { z, type ZodType } from "npm:zod@3.23.8";
import { ValidationError } from "./app-error.ts";

interface ValidationIssue {
  path: string;
  message: string;
}

function toValidationIssues(error: z.ZodError): ValidationIssue[] {
  return error.issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join(".") : "body",
    message: issue.message,
  }));
}

export async function parseJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<T> {
  let data: unknown;

  try {
    data = await request.json();
  } catch {
    throw new ValidationError("Invalid JSON body");
  }

  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ValidationError(
      "Invalid request body",
      toValidationIssues(result.error),
    );
  }

  return result.data;
}

export function parseInput<T>(
  schema: ZodType<T>,
  input: unknown,
  source: string,
): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ValidationError(
      `Invalid ${source}`,
      toValidationIssues(result.error),
    );
  }

  return result.data;
}
