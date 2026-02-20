import type { Blog, CreateBlogInput, UpdateBlogInput } from "./blog.ts";

export interface BlogRepository {
  create(input: CreateBlogInput): Promise<Blog>;
  list(): Promise<Blog[]>;
  findById(id: string): Promise<Blog | null>;
  update(id: string, input: UpdateBlogInput): Promise<Blog | null>;
  delete(id: string): Promise<boolean>;
}
