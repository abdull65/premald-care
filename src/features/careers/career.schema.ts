import { z } from "zod";

export const careerEditorSchema = z.object({
  title: z.string().min(3, "Job title is required"),
  slug: z.string().min(3, "Slug is required"),
  department: z.string().min(2, "Department is required"),
  location: z.string().min(2, "Location is required"),
  type: z.string().min(2, "Employment type is required"),
  salary: z.string().optional(),
  status: z.enum(["OPEN", "DRAFT", "CLOSED"]),
  shortDescription: z.string().min(10, "Short description is required"),
  description: z.string().min(20, "Job description is required"),
  requirements: z.string().optional(),
  responsibilities: z.string().optional(),
  benefits: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export type CareerEditorValues = z.infer<typeof careerEditorSchema>;
