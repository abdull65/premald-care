import { z } from "zod";

export const settingsFormSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  tagline: z.string().optional(),

  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(5, "Phone number is required"),
  whatsapp: z.string().optional(),

  addressLine1: z.string().min(2, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  postcode: z.string().min(2, "Postcode is required"),
  country: z.string().min(2, "Country is required"),

  facebook: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),

  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),

  logoUrl: z.string().optional(),
  faviconUrl: z.string().optional(),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;
