export interface User {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateUserInput {
  email: string;
}
