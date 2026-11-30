import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  genre: z.string().trim().min(1, "Genre is required"),
  authorId: z.number().int().positive(),
  publishedYear: z.number().int().min(1).max(new Date().getFullYear()),
});

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});