import type { CreateUserUseCase } from "../application/create-user.ts";
import type { ListUsersUseCase } from "../application/list-users.ts";
import type { User } from "../domain/user.ts";

interface UserControllerDependencies {
  createUser: CreateUserUseCase;
  listUsers: ListUsersUseCase;
}

export class UserController {
  private readonly createUserUseCase: CreateUserUseCase;
  private readonly listUsersUseCase: ListUsersUseCase;

  constructor(dependencies: UserControllerDependencies) {
    this.createUserUseCase = dependencies.createUser;
    this.listUsersUseCase = dependencies.listUsers;
  }

  async create(input: { email?: string }): Promise<User> {
    return this.createUserUseCase.execute({
      email: input.email ?? "",
    });
  }

  async list(): Promise<User[]> {
    return this.listUsersUseCase.execute();
  }
}
