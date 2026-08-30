import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
// @ts-ignore: allow global CSS import in Next.js root layout
import './globals.css';

export const metadata: Metadata = {
  title: 'PetSellers - Pet Adoption Platform',
  description: 'Find and list pets for adoption. Manage your listings, applications, and payments in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfair.variable} antialiased`}>{children}</body>
    </html>
  );
}
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
