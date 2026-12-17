import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

interface BrowserFrameProps {
  url: string;
  image: string;
  alt: string;
  liveHref?: string;
  liveLabel?: string;
}

export function BrowserFrame({ url, image, alt, liveHref, liveLabel }: BrowserFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `perspective(1200px) rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg) translateY(${active ? -4 : 0}px)`;

      if (active || Math.abs(targetX - currentX) > 0.015 || Math.abs(targetY - currentY) > 0.015) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.style.transform = '';
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 4.5;
      targetY = -ny * 3.5;
      active = true;
      startTick();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      active = false;
      startTick();
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="browser-card overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0B0F18]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[#0E1422] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
        </div>

        <div className="font-mono-tech truncate rounded-md border border-[var(--line)] bg-[#060910] px-3 py-1 text-[11px] text-[var(--ink-soft)]">
          {url}
        </div>

        <div className="flex min-w-[42px] justify-end">
          {liveHref && liveLabel ? (
            <a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="btn-kinetic-secondary font-mono-tech inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[var(--accent-bright)] hover:text-white"
            >
              <span className="hidden sm:inline">{liveLabel}</span>
              <ExternalLink className="btn-icon-diag h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]/45" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="overflow-hidden bg-[#060910]">
        <img
          src={image}
          alt={alt}
          className="block w-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
}
