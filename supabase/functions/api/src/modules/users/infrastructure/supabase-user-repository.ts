import type { SupabaseClient } from "npm:@supabase/supabase-js@2.50.2";
import { AppError, ValidationError } from "../../../shared/http/app-error.ts";
import type { CreateUserInput, User } from "../domain/user.ts";
import type { UserRepository } from "../domain/user-repository.ts";

interface UserRow {
  id: string;
  email: string;
  created_at: string | null;
  updated_at: string | null;
}

interface PostgrestLikeError {
  code?: string;
  details?: string | null;
  hint?: string | null;
  message: string;
}

function mapRowToDomain(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    createdAt: row.created_at ?? new Date(0).toISOString(),
    updatedAt: row.updated_at,
  };
}

function mapSupabaseError(
  error: PostgrestLikeError,
  message: string,
): AppError {
  if (error.code === "23505") {
    return new ValidationError("email already exists", {
      code: error.code,
      details: error.details,
    });
  }

  if (error.code === "PGRST205") {
    return new AppError(
      "users module is unavailable because public.users is not provisioned yet",
      503,
      {
        code: error.code,
        message: error.message,
      },
    );
  }

  return new AppError(message, 500, {
    code: error.code,
    details: error.details,
    hint: error.hint,
    message: error.message,
  });
}

export class SupabaseUserRepository implements UserRepository {
  constructor(private readonly supabase: SupabaseClient) {}

  async create(input: CreateUserInput): Promise<User> {
    const { data, error } = await this.supabase
      .from("users")
      .insert({
        email: input.email,
      })
      .select("id,email,created_at,updated_at")
      .single();

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to create user",
      );
    }

    return mapRowToDomain(data as UserRow);
  }

  async list(): Promise<User[]> {
    const { data, error } = await this.supabase
      .from("users")
      .select("id,email,created_at,updated_at")
      .order("created_at", { ascending: false });

    if (error) {
      throw mapSupabaseError(
        error as PostgrestLikeError,
        "Failed to list users",
      );
    }

    return ((data ?? []) as UserRow[]).map(mapRowToDomain);
  }
}
