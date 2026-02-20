export interface Blog {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
}

export interface CreateBlogInput {
  title: string;
  content: string;
  authorId: string;
}

export interface UpdateBlogInput {
  title?: string;
  content?: string;
}
