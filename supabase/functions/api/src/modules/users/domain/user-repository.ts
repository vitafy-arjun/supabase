import type { CreateUserInput, User } from "./user.ts";

export interface UserRepository {
  create(input: CreateUserInput): Promise<User>;
  list(): Promise<User[]>;
}
