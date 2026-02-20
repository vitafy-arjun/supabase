import type { TaskRepository } from "../domain/task-repository.ts";
import { TaskNotFoundError } from "./task-not-found-error.ts";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.taskRepository.delete(id);

    if (!deleted) {
      throw new TaskNotFoundError(id);
    }
  }
}
