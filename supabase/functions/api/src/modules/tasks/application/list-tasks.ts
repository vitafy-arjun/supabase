import type { Task } from "../domain/task.ts";
import type { TaskRepository } from "../domain/task-repository.ts";

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(): Promise<Task[]> {
    return this.taskRepository.list();
  }
}
