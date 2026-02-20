import { ValidationError } from "../../../shared/http/app-error.ts";
import type { CreateTaskInput, Task } from "../domain/task.ts";
import type { TaskRepository } from "../domain/task-repository.ts";

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<Task> {
    const title = input.title?.trim();

    if (!title) {
      throw new ValidationError("title is required");
    }

    const description = input.description?.trim();

    return this.taskRepository.create({
      title,
      description,
    });
  }
}
