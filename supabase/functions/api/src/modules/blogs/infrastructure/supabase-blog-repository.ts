import type { SupabaseClient } from "npm:@supabase/supabase-js@2.50.2";
import { AppError, ValidationError } from "../../../shared/http/app-error.ts";
import type { Blog, CreateBlogInput, UpdateBlogInput } from "../domain/blog.ts";
import type { BlogRepository } from "../domain/blog-repository.ts";

interface BlogRow {
  id: string;
  title: string;
  content: string;
  author_id: string;
  created_at: string | null;
}

interface PostgrestLikeError {
  code?: string;
  details?: string | null;
  hint?: string | null;
  message: string;
}

function mapRowToDomain(row: BlogRow): Blog {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    authorId: row.author_id,
    createdAt: row.created_at ?? new Date(0).toISOString(),
  };
}

function mapSupabaseError(
  error: PostgrestLikeError,
  message: string,
): AppError {
  if (error.code === "PGRST205") {
    return new AppError(
      "blogs module is unavailable because public.blogs is not provisioned yet",
      503,
      {
        code: error.code,
        message: error.message,
      },
    );
  }

  if (error.code === "23503") {
    return new ValidationError("authorId does not exist in users table", {
      code: error.code,
      details: error.details,
    });
  }

  if (error.code === "22P02") {
    return new ValidationError("invalid UUID format", {
      code: error.code,
      details: error.details,
    });
  }

  return new AppError(message, 500, {
    code: error.code,
    details: error.details,
    hint: error.hint,
    message: error.message,
  });
}

export class SupabaseBlogRepository implements BlogRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async create(input: CreateBlogInput): Promise<Blog> {
    const { data, error } = await this.supabase
      .from("blogs")
      .insert({
        title: input.title,
        content: input.content,
        author_id: input.authorId,
      })
      .select("id,title,content,author_id,created_at")
      .single();

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to create blog",
      );
    }

    return mapRowToDomain(data as BlogRow);
  }

  async list(): Promise<Blog[]> {
    const { data, error } = await this.supabase
      .from("blogs")
      .select("id,title,content,author_id,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to list blogs",
      );
    }

    return ((data ?? []) as BlogRow[]).map(mapRowToDomain);
  }

  async findById(id: string): Promise<Blog | null> {
    const { data, error } = await this.supabase
      .from("blogs")
      .select("id,title,content,author_id,created_at")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to fetch blog",
      );
    }

    if (!data) {
      return null;
    }

    return mapRowToDomain(data as BlogRow);
  }

  async update(id: string, input: UpdateBlogInput): Promise<Blog | null> {
    const updatePayload: { title?: string; content?: string } = {};

    if (input.title !== undefined) {
      updatePayload.title = input.title;
    }

    if (input.content !== undefined) {
      updatePayload.content = input.content;
    }

    const { data, error } = await this.supabase
      .from("blogs")
      .update(updatePayload)
      .eq("id", id)
      .select("id,title,content,author_id,created_at")
      .maybeSingle();

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to update blog",
      );
    }

    if (!data) {
      return null;
    }

    return mapRowToDomain(data as BlogRow);
  }

  async delete(id: string): Promise<boolean> {
    const { count, error } = await this.supabase
      .from("blogs")
      .delete({ count: "exact" })
      .eq("id", id);

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to delete blog",
      );
    }

    return (count ?? 0) > 0;
  }
}
