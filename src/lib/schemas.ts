import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

export const SignupSchema = z.object({
  companyName: z.string().min(2, { message: "Company name must be at least 2 characters." }),
  name: z.string().min(2, { message: "Your name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

export const ExpenseSchema = z.object({
  amount: z.coerce.number().positive({ message: "Amount must be positive." }),
  currency: z.string().min(3).max(3),
  date: z.date(),
  category: z.string().min(1, { message: "Please select a category." }),
  description: z.string().min(3, { message: "Description must be at least 3 characters." }),
  receipt: z.any().optional(),
});
