import './globals.css';
import type { Metadata, Viewport } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'The Room That Remembers — 404 Experience',
  description: 'Even lost pages leave something behind. An interactive haunted 404 adventure.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#12090C] text-[#F1E6D6] antialiased min-h-screen relative selection:bg-[#FF5C61] selection:text-[#12090C]">
        <div className="crt-overlay" aria-hidden="true" />
        <div className="noise-overlay" aria-hidden="true" />
        <main className="min-h-screen relative z-10 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
