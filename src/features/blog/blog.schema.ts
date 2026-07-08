import { z } from "zod";

export const articleEditorSchema = z.object({
  title: z.string().min(3, "Title is required"),
  slug: z.string().min(3, "Slug is required"),
  categoryId: z.string().min(1, "Category is required"),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  excerpt: z.string().min(10, "Excerpt is required"),
  content: z.string().min(20, "Article content is required"),
  coverImage: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export type ArticleEditorValues = z.infer<typeof articleEditorSchema>;
