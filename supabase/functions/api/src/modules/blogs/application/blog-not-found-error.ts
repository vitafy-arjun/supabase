import { AppError } from "../../../shared/http/app-error.ts";

export class BlogNotFoundError extends AppError {
  constructor(blogId: string) {
    super(`Blog '${blogId}' was not found`, 404);
  }
}
