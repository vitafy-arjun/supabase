import { errorResponse } from "./json-response.ts";

export function notFoundHandler(path: string): Response {
  return errorResponse(404, "Route not found", { path });
}
