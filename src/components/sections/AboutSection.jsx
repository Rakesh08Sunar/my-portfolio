import React from 'react';
import {
  Accessibility,
  Boxes,
  Clock,
  Code2,
  GraduationCap,
  Landmark,
  Plug,
  UserCheck,
} from 'lucide-react';
import { ABOUT_CARDS, EDUCATION, PROFILE } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

const ICON_MAP = {
  Clock,
  Landmark,
  Code2,
  Accessibility,
  Boxes,
  Plug,
};

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 border-t border-line/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="About Me"
            title="Building Reliable & Accessible Web Experiences"
            description="React.js developer with a strong frontend foundation, enterprise banking domain experience, and an accessibility-first mindset."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Summary */}
          <div className="lg:col-span-7">
            <RevealOnScroll delay={80}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-[#C4B5FD]">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-heading">Professional Summary</h3>
                </div>
                <p className="text-sm leading-relaxed text-body sm:text-base">{PROFILE.summary}</p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line/70 pt-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-body/80">Experience</dt>
                    <dd className="mt-1 font-semibold text-heading">
                      {PROFILE.experienceYears} Years
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-body/80">Location</dt>
                    <dd className="mt-1 font-semibold text-heading">{PROFILE.location}</dd>
                  </div>
                </dl>
              </SpotlightCard>
            </RevealOnScroll>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <RevealOnScroll delay={120}>
              <SpotlightCard
                className="p-6 sm:p-8"
                spotlightColor="rgba(45, 212, 191, 0.14)"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-heading">Education</h3>
                </div>

                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-line/80 bg-navy/50 p-4"
                    >
                      <h4 className="text-sm font-semibold text-heading">{edu.degree}</h4>
                      <p className="mt-1 text-sm text-body">{edu.institution}</p>
                      <p className="mt-2 inline-flex rounded-md border border-line/80 bg-surface px-2 py-0.5 text-xs font-medium text-[#5EEAD4]">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          </div>
        </div>

        {/* Capability cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_CARDS.map((card, idx) => {
            const IconComponent = ICON_MAP[card.icon] || Code2;
            return (
              <RevealOnScroll key={card.title} delay={idx * 70} className="h-full">
                <SpotlightCard className="group h-full p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent transition-colors group-hover:border-accent/40 group-hover:text-[#5EEAD4]">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold leading-snug text-heading">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-body">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
