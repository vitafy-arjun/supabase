import type { CreateBlogUseCase } from "../application/create-blog.ts";
import type { DeleteBlogUseCase } from "../application/delete-blog.ts";
import type { GetBlogByIdUseCase } from "../application/get-blog-by-id.ts";
import type { ListBlogsUseCase } from "../application/list-blogs.ts";
import type { UpdateBlogUseCase } from "../application/update-blog.ts";
import type { Blog } from "../domain/blog.ts";

interface BlogControllerDependencies {
  createBlog: CreateBlogUseCase;
  listBlogs: ListBlogsUseCase;
  getBlogById: GetBlogByIdUseCase;
  updateBlog: UpdateBlogUseCase;
  deleteBlog: DeleteBlogUseCase;
}

export class BlogController {
  private readonly createBlogUseCase: CreateBlogUseCase;
  private readonly listBlogsUseCase: ListBlogsUseCase;
  private readonly getBlogByIdUseCase: GetBlogByIdUseCase;
  private readonly updateBlogUseCase: UpdateBlogUseCase;
  private readonly deleteBlogUseCase: DeleteBlogUseCase;

  constructor(dependencies: BlogControllerDependencies) {
    this.createBlogUseCase = dependencies.createBlog;
    this.listBlogsUseCase = dependencies.listBlogs;
    this.getBlogByIdUseCase = dependencies.getBlogById;
    this.updateBlogUseCase = dependencies.updateBlog;
    this.deleteBlogUseCase = dependencies.deleteBlog;
  }

  async create(input: {
    title?: string;
    content?: string;
    authorId?: string;
  }): Promise<Blog> {
    return this.createBlogUseCase.execute({
      title: input.title ?? "",
      content: input.content ?? "",
      authorId: input.authorId ?? "",
    });
  }

  async list(): Promise<Blog[]> {
    return this.listBlogsUseCase.execute();
  }

  async getById(id: string): Promise<Blog> {
    return this.getBlogByIdUseCase.execute(id);
  }

  async update(
    id: string,
    input: { title?: string; content?: string },
  ): Promise<Blog> {
    return this.updateBlogUseCase.execute(id, {
      title: input.title,
      content: input.content,
    });
  }

  async delete(id: string): Promise<void> {
    await this.deleteBlogUseCase.execute(id);
  }
}
