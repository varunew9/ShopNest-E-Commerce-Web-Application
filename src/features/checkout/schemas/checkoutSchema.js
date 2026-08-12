import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address")),

  phone: z.string().trim().min(10, "Enter a valid phone number"),

  address: z.string().trim().min(1, "Address is required"),

  city: z.string().trim().min(1, "City is required"),

  state: z.string().trim().min(1, "State is required"),

  postalCode: z.string().trim().min(5, "Enter a valid postal code"),

  country: z.string().trim().min(1, "Country is required"),

  cardNumber: z
    .string()
    .trim()
    .min(1, "Card number is required")
    .regex(/^\d{4}$/, "Enter a valid 4-digit card number"),

  expiry: z
    .string()
    .trim()
    .min(1, "Expiry date is required")
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format"),

  cvv: z
    .string()
    .trim()
    .min(1, "CVV is required")
    .regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
});
