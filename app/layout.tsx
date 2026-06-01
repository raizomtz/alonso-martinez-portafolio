import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Alonso Martínez | iOS & Web Developer',
  description: '3 años creando apps nativas y sistemas web. Especialista en iOS, React y Next.js.',
  keywords: 'iOS, React, Next.js, Swift, desarrollador móvil',
  authors: [{ name: 'Alonso Martínez' }],
  openGraph: {
    title: 'Alonso Martínez | iOS & Web Developer',
    description: 'Portafolio profesional de Alonso Martínez, desarrollador iOS y web',
    url: 'https://tusitio.com',
    siteName: 'Alonso Martínez Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300`}>
        <Providers>
          <Navbar />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}