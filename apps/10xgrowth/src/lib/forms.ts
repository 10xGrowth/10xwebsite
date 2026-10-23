import { z } from "zod";

// Shared by the client forms and the API routes that forward submissions to Notion.

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
