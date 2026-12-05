import React from 'react';
import type { Metadata } from 'next';
import { Geist, Geist_Mono, Press_Start_2P } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import SharedLayout from '@/components/SharedLayout';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const pressStart = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-press-start' });

export const metadata: Metadata = {
  title: {
    default: 'PradipasPorto · Pradipa Yogananda',
    template: '%s · PradipasPorto',
  },
  description:
    'Pradipa Yogananda is a software engineer and Information Technology student in Yogyakarta, building web and Android apps.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${pressStart.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <SharedLayout>{children}</SharedLayout>
        <Analytics />
      </body>
    </html>
  );
}
