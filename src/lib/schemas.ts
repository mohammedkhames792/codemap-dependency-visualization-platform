import { z } from "zod";
import { FRAMEWORKS } from "@/constants";

const email = z.string().trim().min(1, "Email is required").pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
  remember: z.boolean(),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name is too long"),
    email,
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "Include an uppercase letter")
      .regex(/[0-9]/, "Include a number"),
    confirm: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords do not match" });

export const forgotSchema = z.object({ email });

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(48, "Max 48 characters"),
  description: z.string().trim().max(160, "Max 160 characters"),
  framework: z.enum(FRAMEWORKS as [string, ...string[]]),
  language: z.enum(["TypeScript", "JavaScript"]),
  repository: z.string().trim().max(80, "Max 80 characters"),
  tags: z.string().max(80, "Max 80 characters"),
  size: z.enum(["small", "medium", "large"]),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotValues = z.infer<typeof forgotSchema>;
export type ProjectFormValues = z.infer<typeof projectSchema>;
