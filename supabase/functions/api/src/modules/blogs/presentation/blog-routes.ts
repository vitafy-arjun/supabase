import { Hono } from "jsr:@hono/hono";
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
import type { BlogController } from "./blog-controller.ts";
import { createBlogBodySchema, ListBlogsQuery, blogPathParamSchema, CreateBlogBody, listBlogsQuerySchema, updateBlogBodySchema } from "./validations/validation.schema.ts";
import { UpdateBlogBody } from "./validations/validation.schema.ts";
import { BlogPathParams } from "./validations/validation.schema.ts";



function applyPagination<T>(items: T[], query: ListBlogsQuery): T[] {
  const offset = query.offset ?? 0;
  const end = query.limit === undefined ? undefined : offset + query.limit;
  return items.slice(offset, end);
}

export function createBlogRouter(blogController: BlogController): Hono {
  const router = new Hono();
  // router.use("*", requireAuth());

  router.post("/", validateBody(createBlogBodySchema), async (context) => {
    const body = getValidatedBody<CreateBlogBody>(context);
    const blog = await blogController.create(body);

    return context.json(successBody(blog, "Blog created"), 201);
  });

  router.get("/", validateQuery(listBlogsQuerySchema), async (context) => {
    const query = getValidatedQuery<ListBlogsQuery>(context);
    const blogs = applyPagination(await blogController.list(), query);
    return context.json(successBody(blogs, "Blogs fetched"), 200);
  });

  router.get("/:id", validateParams(blogPathParamSchema), async (context) => {
    const { id } = getValidatedParams<BlogPathParams>(context);
    const blog = await blogController.getById(id);
    return context.json(successBody(blog, "Blog fetched"), 200);
  });

  router.patch(
    "/:id",
    validateParams(blogPathParamSchema),
    validateBody(updateBlogBodySchema),
    async (context) => {
      const { id } = getValidatedParams<BlogPathParams>(context);
      const body = getValidatedBody<UpdateBlogBody>(context);
      const blog = await blogController.update(id, body);

      return context.json(successBody(blog, "Blog updated"), 200);
    },
  );

  router.delete(
    "/:id",
    validateParams(blogPathParamSchema),
    async (context) => {
      const { id } = getValidatedParams<BlogPathParams>(context);
      await blogController.delete(id);
      return context.json(successBody({}, "Blog deleted"), 200);
    },
  );

  return router;
}
