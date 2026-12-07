import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';

export default function Navbar({ scrollProgress, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-navy/80 backdrop-blur-xl">
      {/* Scroll progress indicator */}
      <div
        className="h-[2px] bg-gradient-to-r from-brand via-[#6366F1] to-accent transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <a
          href="#top"
          aria-label={`${PROFILE.name} — back to top`}
          className="group flex items-center gap-2.5 rounded-lg font-semibold tracking-tight text-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand/35 bg-gradient-to-br from-brand/25 to-accent/20 text-sm font-bold text-[#DDD6FE] transition-transform group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="text-base sm:text-lg">
            {PROFILE.shortName}
            <span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-brand/15 text-[#C4B5FD]'
                    : 'text-body hover:bg-surface/80 hover:text-heading'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="ml-3 rounded-xl bg-gradient-to-r from-brand to-accent px-4 py-2 text-sm font-semibold text-[#080D1A] shadow-lg shadow-brand/20 transition hover:brightness-110"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-body transition-colors hover:bg-surface hover:text-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="space-y-2 border-t border-line bg-surface px-4 py-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              aria-current={activeSection === link.id ? 'page' : undefined}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-brand/15 text-[#C4B5FD]'
                  : 'text-body hover:bg-card hover:text-heading'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl bg-gradient-to-r from-brand to-accent px-3 py-2.5 text-center text-sm font-semibold text-[#080D1A]"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
