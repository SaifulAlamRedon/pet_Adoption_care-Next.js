import { cookies } from 'next/headers';

export const getServerToken = (): string | null => {
  const cookieStore = cookies();
  return cookieStore.get('pet_sellers_token')?.value ?? null;
};
