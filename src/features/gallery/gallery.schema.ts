import { z } from "zod";

export const albumFormSchema = z.object({
  title: z.string().min(2, "Album title is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  coverImage: z.string().optional(),
});

export type AlbumFormValues = z.infer<typeof albumFormSchema>;
