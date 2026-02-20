import type { Hono } from "jsr:@hono/hono";
import { buildBlogModule } from "../modules/blogs/container.ts";
import { buildTaskModule } from "../modules/tasks/container.ts";
import { buildUserModule } from "../modules/users/container.ts";
import { getAdminSupabaseClient } from "../shared/supabase/admin-client.ts";

export function registerRoutes(app: Hono): void {
  const supabase = getAdminSupabaseClient();
  const taskModule = buildTaskModule();
  const blogModule = buildBlogModule({ supabase });
  const userModule = buildUserModule({ supabase });

  app.route("/blogs", blogModule.blogRouter);
  app.route("/users", userModule.userRouter);
  app.route("/tasks", taskModule.taskRouter);
}
