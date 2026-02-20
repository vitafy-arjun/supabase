import type { SupabaseClient } from "npm:@supabase/supabase-js@2.50.2";
import { CreateBlogUseCase } from "./application/create-blog.ts";
import { DeleteBlogUseCase } from "./application/delete-blog.ts";
import { GetBlogByIdUseCase } from "./application/get-blog-by-id.ts";
import { ListBlogsUseCase } from "./application/list-blogs.ts";
import { UpdateBlogUseCase } from "./application/update-blog.ts";
import { SupabaseBlogRepository } from "./infrastructure/supabase-blog-repository.ts";
import { BlogController } from "./presentation/blog-controller.ts";
import { createBlogRouter } from "./presentation/blog-routes.ts";

interface BlogModuleDependencies {
  supabase: SupabaseClient;
}

export function buildBlogModule(dependencies: BlogModuleDependencies) {
  const blogRepository = new SupabaseBlogRepository(dependencies.supabase);

  const createBlog = new CreateBlogUseCase(blogRepository);
  const listBlogs = new ListBlogsUseCase(blogRepository);
  const getBlogById = new GetBlogByIdUseCase(blogRepository);
  const updateBlog = new UpdateBlogUseCase(blogRepository);
  const deleteBlog = new DeleteBlogUseCase(blogRepository);

  const blogController = new BlogController({
    createBlog,
    listBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
  });

  return {
    blogController,
    blogRouter: createBlogRouter(blogController),
  };
}
