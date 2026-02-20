import { Hono } from "jsr:@hono/hono";
import { z } from "npm:zod@3.23.8";
import { requireAuth } from "../../../shared/http/middleware/auth-middleware.ts";
import {
  getValidatedBody,
  getValidatedQuery,
  validateBody,
  validateQuery,
} from "../../../shared/http/middleware/request-validation-middleware.ts";
import { successBody } from "../../../shared/http/json-response.ts";
import type { UserController } from "./user-controller.ts";

const createUserBodySchema = z.object({
  email: z.string().email("email must be a valid email address"),
});

const listUsersQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

type CreateUserBody = z.infer<typeof createUserBodySchema>;
type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;

function applyPagination<T>(items: T[], query: ListUsersQuery): T[] {
  const offset = query.offset ?? 0;
  const end = query.limit === undefined ? undefined : offset + query.limit;
  return items.slice(offset, end);
}

export function createUserRouter(userController: UserController): Hono {
  const router = new Hono();
  // router.use("*", requireAuth());

  router.post("/", validateBody(createUserBodySchema), async (context) => {
    const body = getValidatedBody<CreateUserBody>(context);
    const user = await userController.create(body);

    return context.json(successBody(user, "User created"), 201);
  });

  router.get("/", validateQuery(listUsersQuerySchema), async (context) => {
    const query = getValidatedQuery<ListUsersQuery>(context);
    const users = applyPagination(await userController.list(), query);
    return context.json(successBody(users, "Users fetched"), 200);
  });

  return router;
}
