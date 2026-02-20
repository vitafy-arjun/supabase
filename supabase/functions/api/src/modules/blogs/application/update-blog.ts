import { ValidationError } from "../../../shared/http/app-error.ts";
import type { Blog, UpdateBlogInput } from "../domain/blog.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";
import { BlogNotFoundError } from "./blog-not-found-error.ts";
import { isUuid } from "./is-uuid.ts";

export class UpdateBlogUseCase {
  constructor(private readonly blogRepository: BlogRepository) {}

  async execute(id: string, input: UpdateBlogInput): Promise<Blog> {
    if (!isUuid(id)) {
      throw new ValidationError("id must be a valid UUID");
    }

    const hasNoBody = input.title === undefined && input.content === undefined;

    if (hasNoBody) {
      throw new ValidationError("at least one updatable field is required");
    }

    if (input.title !== undefined && !input.title.trim()) {
      throw new ValidationError("title cannot be empty");
    }

    if (input.content !== undefined && !input.content.trim()) {
      throw new ValidationError("content cannot be empty");
    }

    const blog = await this.blogRepository.update(id, {
      title: input.title?.trim(),
      content: input.content?.trim(),
    });

    if (!blog) {
      throw new BlogNotFoundError(id);
    }

    return blog;
  }
}
