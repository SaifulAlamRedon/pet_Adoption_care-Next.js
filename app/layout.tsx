import type { Metadata } from 'next';
// TypeScript may complain about side-effect CSS imports when no declaration is present.
// Ignore the next line's type error to allow importing global CSS here.
// @ts-ignore
import './globals.css';

export const metadata: Metadata = {
  title: 'PetSellers — Pet Adoption Platform',
  description: 'Find and list pets for adoption. Manage your listings, applications, and payments in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
