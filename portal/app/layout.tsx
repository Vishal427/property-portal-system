import type { ReactNode } from 'react'
import './globals.css';
import SiteNav from './components/SiteNav';

export const metadata = {
  title: 'Property Portal System',
  description: 'Unified portal for estimator and market analysis apps',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <SiteNav />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:px-8 transition-all duration-300 ease-out">{children}</main>
      </body>
    </html>
  );
}
