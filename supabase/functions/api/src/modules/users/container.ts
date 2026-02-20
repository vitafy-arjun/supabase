import type { SupabaseClient } from "npm:@supabase/supabase-js@2.50.2";
import { CreateUserUseCase } from "./application/create-user.ts";
import { ListUsersUseCase } from "./application/list-users.ts";
import { SupabaseUserRepository } from "./infrastructure/supabase-user-repository.ts";
import { UserController } from "./presentation/user-controller.ts";
import { createUserRouter } from "./presentation/user-routes.ts";

interface UserModuleDependencies {
  supabase: SupabaseClient;
}

export function buildUserModule(dependencies: UserModuleDependencies) {
  const userRepository = new SupabaseUserRepository(dependencies.supabase);

  const createUser = new CreateUserUseCase(userRepository);
  const listUsers = new ListUsersUseCase(userRepository);

  const userController = new UserController({
    createUser,
    listUsers,
  });

  return {
    userController,
    userRouter: createUserRouter(userController),
  };
}
