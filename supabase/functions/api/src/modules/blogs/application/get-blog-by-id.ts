import { ValidationError } from "../../../shared/http/app-error.ts";
import type { Blog } from "../domain/blog.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";
import { BlogNotFoundError } from "./blog-not-found-error.ts";
import { isUuid } from "./is-uuid.ts";

export class GetBlogByIdUseCase {
  constructor(private readonly blogRepository: BlogRepository) {}

  async execute(id: string): Promise<Blog> {
    if (!isUuid(id)) {
      throw new ValidationError("id must be a valid UUID");
    }

    const blog = await this.blogRepository.findById(id);

    if (!blog) {
      throw new BlogNotFoundError(id);
    }

    return blog;
  }
}
