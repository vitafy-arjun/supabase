import type { CreateTaskUseCase } from "../application/create-task.ts";
import type { DeleteTaskUseCase } from "../application/delete-task.ts";
import type { GetTaskByIdUseCase } from "../application/get-task-by-id.ts";
import type { ListTasksUseCase } from "../application/list-tasks.ts";
import type { UpdateTaskUseCase } from "../application/update-task.ts";
import type { Task } from "../domain/task.ts";

interface TaskControllerDependencies {
  createTask: CreateTaskUseCase;
  listTasks: ListTasksUseCase;
  getTaskById: GetTaskByIdUseCase;
  updateTask: UpdateTaskUseCase;
  deleteTask: DeleteTaskUseCase;
}

export class TaskController {
  private readonly createTaskUseCase: CreateTaskUseCase;
  private readonly listTasksUseCase: ListTasksUseCase;
  private readonly getTaskByIdUseCase: GetTaskByIdUseCase;
  private readonly updateTaskUseCase: UpdateTaskUseCase;
  private readonly deleteTaskUseCase: DeleteTaskUseCase;

  constructor(dependencies: TaskControllerDependencies) {
    this.createTaskUseCase = dependencies.createTask;
    this.listTasksUseCase = dependencies.listTasks;
    this.getTaskByIdUseCase = dependencies.getTaskById;
    this.updateTaskUseCase = dependencies.updateTask;
    this.deleteTaskUseCase = dependencies.deleteTask;
  }

  async create(input: { title?: string; description?: string }): Promise<Task> {
    return this.createTaskUseCase.execute({
      title: input.title ?? "",
      description: input.description,
    });
  }

  async list(): Promise<Task[]> {
    return this.listTasksUseCase.execute();
  }

  async getById(id: string): Promise<Task> {
    return this.getTaskByIdUseCase.execute(id);
  }

  async update(
    id: string,
    input: { title?: string; description?: string; completed?: boolean },
  ): Promise<Task> {
    return this.updateTaskUseCase.execute(id, {
      title: input.title,
      description: input.description,
      completed: input.completed,
    });
  }

  async delete(id: string): Promise<void> {
    await this.deleteTaskUseCase.execute(id);
  }
}
