import { Hono } from "jsr:@hono/hono";
import { registerRoutes } from "./routes/index.ts";
import { errorHandler } from "./shared/http/error-handler.ts";
import { successBody } from "./shared/http/json-response.ts";
import { notFoundHandler } from "./shared/http/not-found-handler.ts";

const FUNCTION_NAME_PREFIX = "/api";

export function createApp() {
  const app = new Hono().basePath(FUNCTION_NAME_PREFIX);

  app.get("/health", (context) => {
    return context.json(
      successBody(
        {
          status: "ok",
          service: "api",
          timestamp: new Date().toISOString(),
        },
        "Health check successful",
      ),
      200,
    );
  });

  registerRoutes(app);

  app.notFound((context) => notFoundHandler(context.req.path));
  app.onError((error) => errorHandler(error));

  return app;
}
