import { CreateTaskUseCase } from "./application/create-task.ts";
import { DeleteTaskUseCase } from "./application/delete-task.ts";
import { GetTaskByIdUseCase } from "./application/get-task-by-id.ts";
import { ListTasksUseCase } from "./application/list-tasks.ts";
import { UpdateTaskUseCase } from "./application/update-task.ts";
import { InMemoryTaskRepository } from "./infrastructure/in-memory-task-repository.ts";
import { TaskController } from "./presentation/task-controller.ts";
import { createTaskRouter } from "./presentation/task-routes.ts";

export function buildTaskModule() {
  const taskRepository = new InMemoryTaskRepository();

  const createTask = new CreateTaskUseCase(taskRepository);
  const listTasks = new ListTasksUseCase(taskRepository);
  const getTaskById = new GetTaskByIdUseCase(taskRepository);
  const updateTask = new UpdateTaskUseCase(taskRepository);
  const deleteTask = new DeleteTaskUseCase(taskRepository);

  const taskController = new TaskController({
    createTask,
    listTasks,
    getTaskById,
    updateTask,
    deleteTask,
  });

  return {
    taskController,
    taskRouter: createTaskRouter(taskController),
  };
}
