import type { CreateTaskInput, Task, UpdateTaskInput } from "./task.ts";

export interface TaskRepository {
  create(input: CreateTaskInput): Promise<Task>;
  list(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  update(id: string, input: UpdateTaskInput): Promise<Task | null>;
  delete(id: string): Promise<boolean>;
}
