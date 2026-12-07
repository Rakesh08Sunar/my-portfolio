import React from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';
import SpotlightCard from '../common/SpotlightCard';

export default function HeroSection() {
  const typedRole = useTypewriter(PROFILE.roles);

  return (
    <section id="top" className="relative z-10 overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      {/* Ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand/20 via-[#6366F1]/15 to-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-[#5EEAD4]">
              <span className="h-2 w-2 rounded-full bg-accent animate-ping" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Hi, I’m <span className="text-gradient">{PROFILE.name}</span>
            </h1>

            <h2 className="sr-only">{PROFILE.heroTitle}</h2>
            <div
              aria-hidden="true"
              className="mt-4 flex h-9 items-center text-lg font-semibold text-[#D7DEEB] sm:text-2xl"
            >
              <span>{typedRole}</span>
              <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-accent" />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              Building{' '}
              <span className="font-medium text-heading">scalable</span>,{' '}
              <span className="font-medium text-heading">accessible</span> &amp;{' '}
              <span className="font-medium text-heading">high-performance</span> web applications
              with React.js, Next.js, and Node.js across banking and financial platforms.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-body">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand to-accent px-6 py-3.5 text-sm font-semibold text-[#080D1A] shadow-lg shadow-brand/25 transition hover:brightness-110"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/80 px-6 py-3.5 text-sm font-semibold text-heading transition hover:border-accent/50 hover:bg-card"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-brand/30 bg-brand/10 px-6 py-3.5 text-sm font-semibold text-[#DDD6FE] transition hover:border-brand/60 hover:bg-brand/20"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-xl border border-line bg-surface/80 p-2.5 text-body transition hover:border-accent/45 hover:text-accent"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-xl border border-line bg-surface/80 p-2.5 text-body transition hover:border-accent/45 hover:text-accent"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send an email"
                className="rounded-xl border border-line bg-surface/80 p-2.5 text-body transition hover:border-accent/45 hover:text-accent"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile & developer metrics card */}
          <div className="lg:col-span-5">
            <SpotlightCard className="surface-glow animate-float-slow p-6 sm:p-7">
              {/* Profile area */}
              <div className="flex items-center gap-4 border-b border-line/80 pb-5">
                <div className="relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-brand to-accent opacity-50 blur-md"
                  />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#1B2440] to-card text-2xl font-extrabold tracking-wide">
                    <span className="text-gradient">{PROFILE.initials}</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#C4B5FD]">
                    React.js Developer
                  </p>
                  <p className="mt-0.5 truncate text-lg font-bold text-heading">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-body">
                    Frontend Engineer · {PROFILE.experienceYears} Years
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="mb-5 mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-accent/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  developer.config.js
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-line/90 bg-navy/60 p-4"
                  >
                    <p className="text-xs text-body">{item.label}</p>
                    <p className="mt-1 text-base font-bold leading-snug text-heading">{item.value}</p>
                    <p className="mt-0.5 text-xs text-[#5EEAD4]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-line/80 bg-navy/80 p-4 font-mono text-xs leading-relaxed text-body">
                <p>
                  <span className="text-[#C4B5FD]">const</span>{' '}
                  <span className="text-accent">stack</span> = [
                  <span className="text-[#5EEAD4]">'React.js'</span>,{' '}
                  <span className="text-[#5EEAD4]">'Next.js'</span>,{' '}
                  <span className="text-[#5EEAD4]">'Redux'</span>];
                </p>
                <p className="mt-1">
                  <span className="text-[#C4B5FD]">export const</span>{' '}
                  <span className="text-accent">focus</span> ={' '}
                  <span className="text-[#5EEAD4]">'WCAG &amp; Performance'</span>;
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
