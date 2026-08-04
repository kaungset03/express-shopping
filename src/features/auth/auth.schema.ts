import { z } from "zod";
import { usersTable } from "../../db/schema.ts";
import { createSelectSchema } from "drizzle-orm/zod";


// schema for customer registration and login with OAuth providers like Google and Facebook
export const registerSchema = z
  .object({
    name: z.string("Name is required").min(1, "Name is required"),
    email: z.email("Valid email address is required"),
    username: z.string("Username is required").min(1, "Username is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    provider: z.enum(["email", "google", "facebook"], "Invalid provider"),
    providerAccountId: z.string("Provider account ID is required").min(1, "Provider account ID is required"),
  })
  .strict();

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z.string("Password is required").min(6, "Password must be at least 6 characters"),
  })
  .strict();

export type LoginInput = z.infer<typeof loginSchema>;

export const userResponseSchema = createSelectSchema(usersTable);
export type UserResponse = z.infer<typeof userResponseSchema>;


export const adminRegisterSchema = z
  .object({
    name: z.string("Name is required").min(1, "Name is required"),
    email: z.email("Valid email address is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  })
  .strict();

export type AdminRegisterInput = z.infer<typeof adminRegisterSchema>;