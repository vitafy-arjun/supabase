import type { CreateTaskInput, Task, UpdateTaskInput } from "../domain/task.ts";
import type { TaskRepository } from "../domain/task-repository.ts";

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>();

  async create(input: CreateTaskInput): Promise<Task> {
    const now = new Date().toISOString();
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description ?? null,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.set(task.id, task);

    return task;
  }

  async list(): Promise<Task[]> {
    return [...this.tasks.values()].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  async findById(id: string): Promise<Task | null> {
    return this.tasks.get(id) ?? null;
  }

  async update(id: string, input: UpdateTaskInput): Promise<Task | null> {
    const currentTask = this.tasks.get(id);

    if (!currentTask) {
      return null;
    }

    const updatedTask: Task = {
      ...currentTask,
      title: input.title ?? currentTask.title,
      description: input.description ?? currentTask.description,
      completed: input.completed ?? currentTask.completed,
      updatedAt: new Date().toISOString(),
    };

    this.tasks.set(id, updatedTask);

    return updatedTask;
  }

  async delete(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }
}
