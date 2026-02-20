import type { Context, MiddlewareHandler } from "jsr:@hono/hono";
import type { ZodType } from "npm:zod@3.23.8";
import { ValidationError } from "../app-error.ts";
import { parseInput, parseJsonBody } from "../validation.ts";

const VALIDATED_BODY_KEY = "validatedBody";
const VALIDATED_QUERY_KEY = "validatedQuery";
const VALIDATED_PARAMS_KEY = "validatedParams";

function requireValidatedValue<T>(
  context: Context,
  key: string,
  source: string,
): T {
  const value = context.get(key);
  if (value === undefined) {
    throw new ValidationError(`Missing validated ${source}`);
  }

  return value as T;
}

export function validateBody<T>(schema: ZodType<T>): MiddlewareHandler {
  return async (context, next) => {
    const body = await parseJsonBody(context.req.raw, schema);
    context.set(VALIDATED_BODY_KEY, body);
    await next();
  };
}

export function validateQuery<T>(schema: ZodType<T>): MiddlewareHandler {
  return async (context, next) => {
    const query = parseInput(schema, context.req.query(), "query params");
    context.set(VALIDATED_QUERY_KEY, query);
    await next();
  };
}

export function validateParams<T>(schema: ZodType<T>): MiddlewareHandler {
  return async (context, next) => {
    const params = parseInput(schema, context.req.param(), "path params");
    context.set(VALIDATED_PARAMS_KEY, params);
    await next();
  };
}

export function getValidatedBody<T>(context: Context): T {
  return requireValidatedValue<T>(context, VALIDATED_BODY_KEY, "request body");
}

export function getValidatedQuery<T>(context: Context): T {
  return requireValidatedValue<T>(
    context,
    VALIDATED_QUERY_KEY,
    "query params",
  );
}

export function getValidatedParams<T>(context: Context): T {
  return requireValidatedValue<T>(
    context,
    VALIDATED_PARAMS_KEY,
    "path params",
  );
}
