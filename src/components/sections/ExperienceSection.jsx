import React from 'react';
import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 border-t border-line/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Career Journey"
            title="Professional Experience"
            description="3.5+ years building responsive, scalable frontend applications, reusable component systems, and accessible banking experiences."
          />
        </RevealOnScroll>

        <div className="mx-auto max-w-4xl space-y-8">
          {EXPERIENCE.map((exp, idx) => (
            <RevealOnScroll key={exp.id} delay={idx * 120}>
              <SpotlightCard className="p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-[#6366F1] to-accent"
                />

                <div className="flex flex-col justify-between gap-4 border-b border-line/80 pb-5 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/20 to-accent/15 text-[#C4B5FD]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-bold text-heading">{exp.role}</h3>
                        {exp.current && (
                          <span className="rounded-full border border-accent/30 bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-[#5EEAD4]">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-accent">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        {exp.company}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-body">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start rounded-xl border border-line bg-surface/90 px-3.5 py-2 text-xs text-body md:self-auto sm:text-sm">
                    <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>
                      {exp.period} · <strong className="text-heading">{exp.duration}</strong>
                    </span>
                  </div>
                </div>

                <h4 className="mb-3 mt-5 text-xs font-semibold uppercase tracking-wider text-body/80">
                  Responsibilities
                </h4>
                <ul className="space-y-3">
                  {exp.achievements.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-body sm:text-base">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-line/70 pt-5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-line bg-navy/70 px-3 py-1 text-xs font-medium text-body"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
