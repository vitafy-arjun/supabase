import { ValidationError } from "../../../shared/http/app-error.ts";
import type { CreateUserInput, User } from "../domain/user.ts";
import type { UserRepository } from "../domain/user-repository.ts";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    const email = input.email?.trim().toLowerCase();

    if (!email) {
      throw new ValidationError("email is required");
    }

    if (!EMAIL_REGEX.test(email)) {
      throw new ValidationError("email must be a valid email address");
    }

    return this.userRepository.create({ email });
  }
}
