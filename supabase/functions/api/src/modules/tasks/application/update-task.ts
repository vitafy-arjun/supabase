import { ValidationError } from "../../../shared/http/app-error.ts";
import type { Task, UpdateTaskInput } from "../domain/task.ts";
import type { TaskRepository } from "../domain/task-repository.ts";
import { TaskNotFoundError } from "./task-not-found-error.ts";

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string, input: UpdateTaskInput): Promise<Task> {
    const hasNoBody = input.title === undefined &&
      input.description === undefined &&
      input.completed === undefined;

    if (hasNoBody) {
      throw new ValidationError("at least one updatable field is required");
    }

    if (input.title !== undefined && !input.title.trim()) {
      throw new ValidationError("title cannot be empty");
    }

    const task = await this.taskRepository.update(id, {
      title: input.title?.trim(),
      description: input.description?.trim(),
      completed: input.completed,
    });

    if (!task) {
      throw new TaskNotFoundError(id);
    }

    return task;
  }
}
