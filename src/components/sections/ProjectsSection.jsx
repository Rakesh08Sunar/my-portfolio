import React, { useState } from 'react';
import { ArrowUpRight, Building2, Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolioData';
import ProjectVisual from '../common/ProjectVisual';
import RevealOnScroll from '../common/RevealOnScroll';
import SectionHeading from '../common/SectionHeading';
import SpotlightCard from '../common/SpotlightCard';

export default function ProjectsSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative z-10 border-t border-line/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Featured Work"
            title="Banking & Web Projects"
            description="Company websites, financial calculators, and accessible banking applications delivered for enterprise clients."
          />
        </RevealOnScroll>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-brand to-accent font-semibold text-[#080D1A] shadow-lg shadow-brand/20'
                    : 'border border-line bg-surface/70 text-body hover:border-line/80 hover:text-heading'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <RevealOnScroll key={project.id} delay={idx * 90} className="h-full">
              <SpotlightCard className="group h-full p-4 sm:p-5">
                <div className="flex h-full flex-col">
                  <ProjectVisual project={project} />

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-5 sm:px-2">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.client}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C4B5FD]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-[#C4B5FD]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-body">
                      {project.shortDescription}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="mb-4 flex flex-wrap gap-1.5 border-t border-line/70 pt-4">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-line bg-navy/70 px-2.5 py-1 text-[11px] font-medium text-body"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="rounded-md bg-surface px-2 py-1 text-[11px] text-body">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors group-hover:text-[#5EEAD4]">
                        View Project Details
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Whole-card keyboard-accessible trigger */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View project details for ${project.title}`}
                  className="absolute inset-0 z-20 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                />
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
