import type { Blog } from "../domain/blog.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";

export class ListBlogsUseCase {
  constructor(private readonly blogRepository: BlogRepository) {}

  async execute(): Promise<Blog[]> {
    return this.blogRepository.list();
  }
}
