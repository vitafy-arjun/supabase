import { ValidationError } from "../../../shared/http/app-error.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";
import { BlogNotFoundError } from "./blog-not-found-error.ts";
import { isUuid } from "./is-uuid.ts";

export class DeleteBlogUseCase {
  constructor(private readonly blogRepository: BlogRepository) {}

  async execute(id: string): Promise<void> {
    if (!isUuid(id)) {
      throw new ValidationError("id must be a valid UUID");
    }

    const deleted = await this.blogRepository.delete(id);

    if (!deleted) {
      throw new BlogNotFoundError(id);
    }
  }
}
