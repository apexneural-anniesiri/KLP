import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Kutum – Your Family Information OS',
  description:
    'A secure, intelligent companion that remembers what matters and nudges your family at the right time. Join the waitlist for early access.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn('font-body', inter.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
