import type { User } from "../domain/user.ts";
import type { UserRepository } from "../domain/user-repository.ts";

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(): Promise<User[]> {
    return this.userRepository.list();
  }
}
