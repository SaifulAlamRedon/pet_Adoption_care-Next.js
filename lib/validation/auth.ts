import { z } from 'zod';

export const loginSellerSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .email('Enter a valid email address.')
    .transform((value) => value.toLowerCase()),
  password: z.string().min(1, 'Password is required.'),
});

export const registerSellerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Name is required.')
      .regex(/^[A-Za-z ]+$/, 'Name must contain letters and spaces only.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .email('Enter a valid email address.')
      .transform((value) => value.toLowerCase()),
    phone: z
      .string()
      .trim()
      .regex(/^01\d{9}$/, 'Phone number must be 11 digits and start with 01.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type LoginSellerFormData = z.infer<typeof loginSellerSchema>;
export type RegisterSellerFormData = z.infer<typeof registerSellerSchema>;
