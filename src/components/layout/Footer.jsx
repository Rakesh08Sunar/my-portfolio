import React from 'react';
import { PROFILE } from '../../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line/70 bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-body sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} <span className="text-heading">{PROFILE.name}</span>. Built
          with React, Tailwind CSS &amp; Vite.
        </p>
        <p className="text-xs text-body/80">
          Crafted with semantic HTML &amp; WCAG accessibility best practices.
        </p>
      </div>
    </footer>
  );
}
