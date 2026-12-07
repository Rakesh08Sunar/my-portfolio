import React from 'react';
import { Accessibility, Calculator, Globe2, LayoutDashboard } from 'lucide-react';

const ICON_MAP = {
  Globe2,
  Calculator,
  LayoutDashboard,
  Accessibility,
};

/**
 * Decorative, technology-styled project visual.
 * No screenshots or client logos are used — this is a custom illustration.
 */
export default function ProjectVisual({ project, className = '' }) {
  const IconComponent = ICON_MAP[project.visualIcon] || Globe2;

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-line/70 bg-surface ${className}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-[0.18]`}
      />
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div
        className={`absolute -right-12 -top-14 h-40 w-40 rounded-full bg-gradient-to-br ${project.accent} opacity-25 blur-2xl`}
      />

      <div className="relative flex h-28 items-end justify-between p-4 sm:h-32 sm:p-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-body/70">
            Project
          </p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight text-heading">
            {project.visualLabel}
          </p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-navy/60 text-accent backdrop-blur-sm">
          <IconComponent className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
