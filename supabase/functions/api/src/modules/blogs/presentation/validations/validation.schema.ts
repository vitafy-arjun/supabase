import { z } from "npm:zod@3.23.8";

const blogPathParamSchema = z.object({
    id: z.string().uuid("id must be a valid UUID"),
  });
  
  const listBlogsQuerySchema = z.object({
    limit: z.coerce.number().int().min(1).max(100).optional(),
    offset: z.coerce.number().int().min(0).optional(),
  });
  
  const createBlogBodySchema = z.object({
    title: z.string().trim().min(1, "title is required"),
    content: z.string().trim().min(1, "content is required"),
    authorId: z.string().uuid("authorId must be a valid UUID"),
  });
  
  const updateBlogBodySchema = z
    .object({
      title: z.string().trim().min(1, "title cannot be empty").optional(),
      content: z.string().trim().min(1, "content cannot be empty").optional(),
    })
    .refine((input) => input.title !== undefined || input.content !== undefined, {
      message: "at least one updatable field is required",
      path: [],
    });
  
  type BlogPathParams = z.infer<typeof blogPathParamSchema>;
  type ListBlogsQuery = z.infer<typeof listBlogsQuerySchema>;
  type CreateBlogBody = z.infer<typeof createBlogBodySchema>;
  type UpdateBlogBody = z.infer<typeof updateBlogBodySchema>;

  export { blogPathParamSchema, listBlogsQuerySchema, createBlogBodySchema, updateBlogBodySchema, BlogPathParams, ListBlogsQuery, CreateBlogBody, UpdateBlogBody };