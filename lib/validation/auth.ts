import { z } from 'zod';

export const loginSellerSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

export const registerSellerSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .email('Enter a valid email address.'),
    phone: z.string().trim().min(1, 'Phone number is required.'),
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type LoginSellerFormData = z.infer<typeof loginSellerSchema>;
export type RegisterSellerFormData = z.infer<typeof registerSellerSchema>;
