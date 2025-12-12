import './globals.css';
import { Metadata } from 'next';
import { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Site metadata (Next.js metadata API)
export const metadata: Metadata = {
  title: 'Your Name — Software Engineer',
  description: 'Minimalist portfolio — Frontend-focused software engineer. Projects, skills, and contact.',
  openGraph: {
    title: 'Your Name — Software Engineer',
    description: 'Minimalist portfolio — Frontend-focused software engineer.',
  }
};

// Root layout — semantic and accessible
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="bg-surface text-text antialiased selection:bg-accent/30 selection:text-white">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
