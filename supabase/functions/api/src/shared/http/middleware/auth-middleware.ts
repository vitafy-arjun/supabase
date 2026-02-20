import type { MiddlewareHandler } from "jsr:@hono/hono";
import { UnauthorizedError } from "../app-error.ts";
import { getAdminSupabaseClient } from "../../supabase/admin-client.ts";

function extractBearerToken(
  authorizationHeader: string | undefined,
): string | null {
  if (!authorizationHeader) {
    return null;
  }

  const [scheme, token, ...rest] = authorizationHeader.trim().split(/\s+/);
  if (scheme?.toLowerCase() !== "bearer" || !token || rest.length > 0) {
    return null;
  }

  return token;
}

export function requireAuth(): MiddlewareHandler {
  const supabase = getAdminSupabaseClient();

  return async (context, next) => {
    const token = extractBearerToken(context.req.header("authorization"));

    if (!token) {
      throw new UnauthorizedError("Missing or invalid Authorization header");
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) {
      throw new UnauthorizedError("Unauthorized", {
        reason: error?.message ?? "Invalid access token",
      });
    }

    context.set("authUserId", data.user.id);
    await next();
  };
}
