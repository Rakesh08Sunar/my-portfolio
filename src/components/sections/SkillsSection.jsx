import React from 'react';
import { Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

const ICON_MAP = {
  Code2,
  Layers,
  Server,
  Database,
  Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 border-t border-line/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Technical Arsenal"
            title="Skills & Engineering Capabilities"
            description="The frontend, backend, and tooling stack used to build and maintain enterprise web applications."
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const IconComponent = ICON_MAP[group.icon] || Code2;
            const isBrand = group.accent === 'brand';
            return (
              <RevealOnScroll key={group.title} delay={idx * 80} className="h-full">
                <SpotlightCard
                  className="group h-full p-6"
                  spotlightColor={
                    isBrand ? 'rgba(139, 92, 246, 0.16)' : 'rgba(45, 212, 191, 0.14)'
                  }
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isBrand
                          ? 'border-brand/25 bg-brand/10 text-[#C4B5FD]'
                          : 'border-accent/25 bg-accent/10 text-accent'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-heading">{group.title}</h3>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-lg border border-line bg-navy/70 px-3 py-1.5 text-xs font-medium text-body transition-colors ${
                          isBrand
                            ? 'hover:border-brand/45 hover:text-[#DDD6FE]'
                            : 'hover:border-accent/45 hover:text-[#5EEAD4]'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
