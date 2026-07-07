'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-sm transition duration-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Property Portal
          </Link>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="site-navigation"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            Menu
          </button>
        </div>
        <nav
          id="site-navigation"
          className={`flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/95 p-4 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden md:max-h-full md:opacity-100'
          }`}
        >
          <Link
            href="/"
            className="rounded-lg px-3 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/estimator"
            className="rounded-lg px-3 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:bg-slate-50"
          >
            Estimator
          </Link>
          <Link
            href="/market-analysis"
            className="rounded-lg px-3 py-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:bg-slate-50"
          >
            Market Analysis
          </Link>
        </nav>
      </div>
    </header>
  );
}
