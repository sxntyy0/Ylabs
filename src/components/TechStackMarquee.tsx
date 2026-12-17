import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { TechMarqueeItem } from '../data/ylabsContent';
import { useReveal } from '../hooks/useReveal';

interface TechStackMarqueeProps {
  title: string;
  subtitle: string;
  badgeCount: string;
  rows: [TechMarqueeItem[], TechMarqueeItem[], TechMarqueeItem[]];
}

function getTechIcon(icon: TechMarqueeItem['icon']) {
  switch (icon) {
    case 'code':
      return Code2;
    case 'layers':
      return Layers;
    case 'cpu':
      return Cpu;
    case 'database':
      return Database;
    case 'globe':
      return Globe;
    case 'zap':
      return Zap;
    case 'terminal':
      return Terminal;
    default:
      return Sparkles;
  }
}

function getAccentColor(accent: TechMarqueeItem['accent']) {
  switch (accent) {
    case 'cyan':
      return 'text-sky-400 bg-sky-400/12 border-sky-400/25';
    case 'emerald':
      return 'text-emerald-400 bg-emerald-400/12 border-emerald-400/25';
    case 'amber':
      return 'text-amber-400 bg-amber-400/12 border-amber-400/25';
    default:
      return 'text-blue-400 bg-blue-500/14 border-blue-400/25';
  }
}

export function TechStackMarquee({
  title,
  subtitle,
  badgeCount,
  rows,
}: TechStackMarqueeProps) {
  const headerReveal = useReveal();

  const renderPill = (item: TechMarqueeItem, keyPrefix: string) => {
    const Icon = getTechIcon(item.icon);
    const accentClasses = getAccentColor(item.accent);
    return (
      <div
        key={`${keyPrefix}-${item.id}`}
        className="tech-pill mx-2.5 inline-flex shrink-0 items-center gap-3.5 rounded-full border border-[var(--line)] bg-[#0D1321] px-5 py-3.5 sm:px-6 sm:py-4"
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${accentClasses}`}
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className="whitespace-nowrap text-sm font-semibold text-[var(--ink)] sm:text-base">
          {item.name}
        </span>
        <span className="font-mono-tech whitespace-nowrap rounded-full border border-[var(--line)] bg-[#070A12] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-soft)]">
          {item.group}
        </span>
      </div>
    );
  };

  return (
    <section
      id="stack"
      className="relative overflow-hidden border-b border-[var(--line)] bg-[#070B13] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div
          ref={headerReveal.ref}
          data-visible={headerReveal.visible}
          className="reveal-block flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[var(--ink)] sm:text-5xl">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
              {subtitle}
            </p>
          </div>
          <p className="font-mono-tech tabular-nums shrink-0 text-sm font-semibold text-[var(--accent-bright)]">
            {badgeCount}
          </p>
        </div>
      </div>

      {/* 3 Counter-Scrolling Kinetic Rows (ROSPI-inspired continuous motion, pauses on hover) */}
      <div className="tech-marquee-viewport mt-12 space-y-4 overflow-hidden py-2">
        <div className="tech-marquee-track-left" style={{ animationDuration: '40s' }}>
          <div className="flex items-center">
            {rows[0].map((item) => renderPill(item, 'r1a'))}
          </div>
          <div className="flex items-center" aria-hidden="true">
            {rows[0].map((item) => renderPill(item, 'r1b'))}
          </div>
        </div>

        <div className="tech-marquee-track-right" style={{ animationDuration: '46s' }}>
          <div className="flex items-center">
            {rows[1].map((item) => renderPill(item, 'r2a'))}
          </div>
          <div className="flex items-center" aria-hidden="true">
            {rows[1].map((item) => renderPill(item, 'r2b'))}
          </div>
        </div>

        <div className="tech-marquee-track-left" style={{ animationDuration: '43s' }}>
          <div className="flex items-center">
            {rows[2].map((item) => renderPill(item, 'r3a'))}
          </div>
          <div className="flex items-center" aria-hidden="true">
            {rows[2].map((item) => renderPill(item, 'r3b'))}
          </div>
        </div>
      </div>
    </section>
  );
}
