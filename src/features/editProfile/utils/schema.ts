import { z } from "zod";

export const profileSchema = z.object({
  first_name: z
    .string()
    .min(1, "First Name is Required")
    .max(20, "Maximum 20 characters"),

  last_name: z
    .string()
    .min(1, "Last Name is Required")
    .max(20, "Maximum 20 characters"),

  company_name: z
    .string()
    .min(1, "Company is Required")
    .max(50, "Maximum 50 characters"),

  email: z
    .string()
    .min(1, "Email is Required")
    .email("Invalid Email Address"),

  phone_number: z
    .string()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits")
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit number"),

  bio: z
    .string()
    .min(1, "Bio is Required")
    .max(300, "Maximum 300 characters"),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
