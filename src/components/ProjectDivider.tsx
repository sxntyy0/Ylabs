import { useReveal } from '../hooks/useReveal';

interface ProjectDividerProps {
  indexLabel: string;
  dividerTag: string;
}

export function ProjectDivider({ indexLabel, dividerTag }: ProjectDividerProps) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      className="my-14 flex items-center gap-4 sm:my-20 sm:gap-6"
      aria-hidden="true"
    >
      {/* Left expanding beam with rightward traveling comet */}
      <div
        data-visible={visible}
        className="divider-beam-line divider-comet-left flex-1"
      />

      {/* Centered kinetic telemetry separator badge */}
      <div
        data-visible={visible}
        className="reveal-block inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#60A5FA]/30 bg-[#0B1222] px-4 py-1.5 shadow-[0_0_24px_rgba(59,130,246,0.16)]"
      >
        <span className="h-1.5 w-1.5 rotate-45 bg-[#38BDF8]" />
        <span className="font-mono-tech text-[11px] font-bold tracking-[0.14em] text-[#93C5FD]">
          {indexLabel}
        </span>
        <span className="h-3 w-px bg-white/15" />
        <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] text-[var(--ink-soft)]">
          {dividerTag}
        </span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
        </span>
      </div>

      {/* Right expanding beam with leftward traveling comet */}
      <div
        data-visible={visible}
        className="divider-beam-line divider-comet-right flex-1"
      />
    </div>
  );
}
