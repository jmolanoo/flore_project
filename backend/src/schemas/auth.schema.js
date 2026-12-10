import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(5, { message: "Password must be at least 5 characters long" })
});

export const registerSchema = z.object({
  username: z.string({
    required_error: "Username is required"
  }).min(3, { message: "Username must be at least 3 characters long" }),

  email: z.string({
    required_error: "Email is required"
  }).email({ message: "Invalid email address" }),

  password: z.string({
    required_error: "Password is required"
  }).min(5, { message: "Password must be at least 5 characters long" }),

  phone: z.string().optional(),

  role: z.enum(["client", "employee"]).optional()
});