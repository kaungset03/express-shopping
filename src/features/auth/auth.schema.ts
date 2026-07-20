import { z } from "zod";
import { usersTable } from "../../db/schema.ts";
import { createSelectSchema } from "drizzle-orm/zod";

export const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    provider: z.enum(["email", "google", "facebook"]).default("email"),
  })
  .strict();

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  })
  .strict();

export type LoginInput = z.infer<typeof loginSchema>;

export const userResponseSchema = createSelectSchema(usersTable);
export type UserResponse = z.infer<typeof userResponseSchema>;
