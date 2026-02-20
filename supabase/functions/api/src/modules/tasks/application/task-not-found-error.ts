import { AppError } from "../../../shared/http/app-error.ts";

export class TaskNotFoundError extends AppError {
  constructor(taskId: string) {
    super(`Task '${taskId}' was not found`, 404);
  }
}
