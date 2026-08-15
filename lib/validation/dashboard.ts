import { z } from 'zod';

export const PET_SPECIES_OPTIONS = [
  'dog',
  'cat',
  'bird',
  'rabbit',
  'hamster',
  'fish',
  'reptile',
  'other',
] as const;

export const PET_GENDER_OPTIONS = ['male', 'female'] as const;

export const PAYMENT_STATUS_OPTIONS = [
  'completed',
  'pending',
  'failed',
] as const;

const requiredNumberString = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .refine((value) => !Number.isNaN(Number(value)), `${label} must be a valid number.`);

export const createPetFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Pet name is required.')
    .max(100, 'Pet name must be 100 characters or fewer.'),
  age: requiredNumberString('Age')
    .transform((value) => Number(value))
    .refine((value) => value >= 0, 'Age must be 0 or greater.'),
  species: z.enum(PET_SPECIES_OPTIONS, {
    message: 'Please select a species.',
  }),
  breed: z
    .string()
    .trim()
    .min(1, 'Breed is required.')
    .max(50, 'Breed must be 50 characters or fewer.'),
  gender: z.enum(PET_GENDER_OPTIONS, {
    message: 'Please select a gender.',
  }),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required.')
    .max(500, 'Description must be 500 characters or fewer.'),
  adoptionFee: requiredNumberString('Adoption fee')
    .transform((value) => Number(value))
    .refine((value) => value >= 0, 'Adoption fee must be 0 or greater.'),
});

export const createPaymentFormSchema = z.object({
  petId: requiredNumberString('Pet ID')
    .transform((value) => Number(value))
    .refine((value) => Number.isInteger(value) && value >= 1, 'Pet ID must be at least 1.'),
  amount: requiredNumberString('Amount')
    .transform((value) => Number(value))
    .refine((value) => value >= 0, 'Amount must be 0 or greater.'),
  status: z.enum(PAYMENT_STATUS_OPTIONS),
  transactionId: z
    .string()
    .trim()
    .max(100, 'Transaction ID must be 100 characters or fewer.')
    .transform((value) => value || undefined),
});

export type CreatePetFormInput = z.input<typeof createPetFormSchema>;
export type CreatePaymentFormInput = z.input<typeof createPaymentFormSchema>;
