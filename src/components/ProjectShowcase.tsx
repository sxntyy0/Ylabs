import { ArrowUpRight } from 'lucide-react';
import { ProjectCaseStudy } from '../data/ylabsContent';
import { useReveal } from '../hooks/useReveal';
import { BrowserFrame } from './BrowserFrame';
import { ProjectDivider } from './ProjectDivider';

interface ProjectShowcaseProps {
  project: ProjectCaseStudy;
}

const STAGGER_DELAYS = ['0ms', '55ms', '115ms', '175ms'];

export function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const headerReveal = useReveal<HTMLDivElement>(0.12);
  const frameReveal = useReveal<HTMLDivElement>(0.12);
  const gridReveal = useReveal<HTMLDivElement>(0.12);

  return (
    <article className="relative">
      <ProjectDivider
        indexLabel={project.indexLabel}
        dividerTag={project.dividerTag}
      />

      <div
        ref={headerReveal.ref}
        data-visible={headerReveal.visible}
        className="reveal-block"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-xs font-medium text-[var(--accent-bright)]">
              {project.tag}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              {project.title}
            </h3>
          </div>

          {project.liveHref && project.liveLabel && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noreferrer"
              className="btn-kinetic-secondary inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#60A5FA]/40 bg-[var(--accent-deep)] px-4 py-2 text-xs font-semibold text-[#BFDBFE] hover:text-white"
            >
              {project.liveLabel}
              <ArrowUpRight className="btn-icon-diag h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-soft)]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--ink-soft)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Curtain-reveal animated browser frame */}
      <div
        ref={frameReveal.ref}
        data-visible={frameReveal.visible}
        className="curtain-reveal mt-7"
      >
        <BrowserFrame
          url={project.urlBar}
          image={project.image}
          alt={project.imageAlt}
          liveHref={project.liveHref}
          liveLabel={project.liveLabel}
        />
        {project.footnote && (
          <p className="mt-3 text-xs leading-relaxed text-[var(--ink-faint)]">
            {project.footnote}
          </p>
        )}
      </div>

      {/* Staggered Engineering Decision Cards */}
      <div ref={gridReveal.ref} className="mt-7 grid gap-4 sm:grid-cols-2">
        {project.decisions.map((decision, idx) => (
          <div
            key={decision.title}
            data-visible={gridReveal.visible}
            style={{ transitionDelay: gridReveal.visible ? STAGGER_DELAYS[idx] ?? '0ms' : '0ms' }}
            className="decision-stagger decision-card rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"
          >
            <h4 className="font-[var(--font-display)] text-base font-semibold text-[var(--ink)]">
              {decision.title}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">
              {decision.body}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
