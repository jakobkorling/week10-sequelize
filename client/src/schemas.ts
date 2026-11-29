import { z } from "zod";

export const bookFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  genre: z.string().trim().min(1, "Genre is required"),
  authorId: z.coerce.number().int().positive("Choose an author"),
  publishedYear: z.coerce
    .number()
    .int()
    .min(1, "Published year is required")
    .max(new Date().getFullYear(), "Published year cannot be in the future"),
});