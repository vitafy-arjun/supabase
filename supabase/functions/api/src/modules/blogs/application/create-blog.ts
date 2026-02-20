import { ValidationError } from "../../../shared/http/app-error.ts";
import type { Blog, CreateBlogInput } from "../domain/blog.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";
import { isUuid } from "./is-uuid.ts";

export class CreateBlogUseCase {
  constructor(private readonly blogRepository: BlogRepository) {}

  async execute(input: CreateBlogInput): Promise<Blog> {
    const title = input.title?.trim();
    const content = input.content?.trim();
    const authorId = input.authorId?.trim();

    if (!title) {
      throw new ValidationError("title is required");
    }

    if (!content) {
      throw new ValidationError("content is required");
    }

    if (!authorId) {
      throw new ValidationError("authorId is required");
    }

    if (!isUuid(authorId)) {
      throw new ValidationError("authorId must be a valid UUID");
    }

    return this.blogRepository.create({
      title,
      content,
      authorId,
    });
  }
}
