import { Hono } from "jsr:@hono/hono";
import { z } from "npm:zod@3.23.8";
import { requireAuth } from "../../../shared/http/middleware/auth-middleware.ts";
import {
  getValidatedBody,
  getValidatedParams,
  getValidatedQuery,
  validateBody,
  validateParams,
  validateQuery,
} from "../../../shared/http/middleware/request-validation-middleware.ts";
import { successBody } from "../../../shared/http/json-response.ts";
import type { TaskController } from "./task-controller.ts";

const taskPathParamSchema = z.object({
  id: z.string().trim().min(1, "id is required"),
});

const listTasksQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

const createTaskBodySchema = z.object({
  title: z.string().trim().min(1, "title is required"),
  description: z
    .string()
    .trim()
    .min(1, "description cannot be empty")
    .optional(),
});

const updateTaskBodySchema = z
  .object({
    title: z.string().trim().min(1, "title cannot be empty").optional(),
    description: z
      .string()
      .trim()
      .min(1, "description cannot be empty")
      .optional(),
    completed: z.boolean().optional(),
  })
  .refine(
    (input) =>
      input.title !== undefined ||
      input.description !== undefined ||
      input.completed !== undefined,
    {
      message: "at least one updatable field is required",
      path: [],
    },
  );

type TaskPathParams = z.infer<typeof taskPathParamSchema>;
type ListTasksQuery = z.infer<typeof listTasksQuerySchema>;
type CreateTaskBody = z.infer<typeof createTaskBodySchema>;
type UpdateTaskBody = z.infer<typeof updateTaskBodySchema>;

function applyPagination<T>(items: T[], query: ListTasksQuery): T[] {
  const offset = query.offset ?? 0;
  const end = query.limit === undefined ? undefined : offset + query.limit;
  return items.slice(offset, end);
}

export function createTaskRouter(taskController: TaskController): Hono {
  const router = new Hono();
  router.use("*", requireAuth());

  router.post("/", validateBody(createTaskBodySchema), async (context) => {
    const body = getValidatedBody<CreateTaskBody>(context);
    const task = await taskController.create(body);

    return context.json(successBody(task, "Task created"), 201);
  });

  router.get("/", validateQuery(listTasksQuerySchema), async (context) => {
    const query = getValidatedQuery<ListTasksQuery>(context);
    const tasks = applyPagination(await taskController.list(), query);
    return context.json(successBody(tasks, "Tasks fetched"), 200);
  });

  router.get("/:id", validateParams(taskPathParamSchema), async (context) => {
    const { id } = getValidatedParams<TaskPathParams>(context);
    const task = await taskController.getById(id);
    return context.json(successBody(task, "Task fetched"), 200);
  });

  router.patch(
    "/:id",
    validateParams(taskPathParamSchema),
    validateBody(updateTaskBodySchema),
    async (context) => {
      const { id } = getValidatedParams<TaskPathParams>(context);
      const body = getValidatedBody<UpdateTaskBody>(context);
      const task = await taskController.update(id, body);

      return context.json(successBody(task, "Task updated"), 200);
    },
  );

  router.delete(
    "/:id",
    validateParams(taskPathParamSchema),
    async (context) => {
      const { id } = getValidatedParams<TaskPathParams>(context);
      await taskController.delete(id);
      return context.json(successBody({}, "Task deleted"), 200);
    },
  );

  return router;
}
