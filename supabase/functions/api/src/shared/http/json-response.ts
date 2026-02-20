export interface ApiSuccessBody<T> {
  data: T;
  message: string;
}

export interface ApiErrorBody {
  data: Record<string, never>;
  message: string;
  details?: unknown;
}

export function successBody<T>(data: T, message: string): ApiSuccessBody<T> {
  return { data, message };
}

export function errorBody(message: string, details?: unknown): ApiErrorBody {
  return {
    data: {},
    message,
    ...(details === undefined ? {} : { details }),
  };
}

export function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}

export function successResponse<T>(
  status: number,
  data: T,
  message: string,
): Response {
  return jsonResponse(status, successBody(data, message));
}

export function errorResponse(
  status: number,
  message: string,
  details?: unknown,
): Response {
  return jsonResponse(status, errorBody(message, details));
}
