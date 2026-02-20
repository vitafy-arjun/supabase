import type { Task } from "../domain/task.ts";
import type { TaskRepository } from "../domain/task-repository.ts";
import { TaskNotFoundError } from "./task-not-found-error.ts";

export class GetTaskByIdUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<Task> {
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new TaskNotFoundError(id);
    }

    return task;
  }
}
