import { useEffect, useRef } from 'react';
import { Cpu, Database, Layers, Sparkles } from 'lucide-react';

interface HeroMotionStageProps {
  nodes: {
    top: string;
    right: string;
    bottom: string;
    left: string;
    status: string;
  };
}

export function HeroMotionStage({ nodes }: HeroMotionStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;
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
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      card.style.transform = `perspective(950px) rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg)`;

      if (active || Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 10;
      targetY = -ny * 10;
      active = true;
      startTick();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      active = false;
      startTick();
    };

    stage.addEventListener('mousemove', onMove, { passive: true });
    stage.addEventListener('mouseleave', onLeave);

    return () => {
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="hero-rise hero-d3 relative mx-auto w-full max-w-[440px] select-none"
      aria-hidden="true"
    >
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[#0A0F1A]/90 p-5 shadow-[0_28px_80px_rgba(37,99,235,0.16)] backdrop-blur-md"
        style={{ willChange: 'transform' }}
      >
        {/* Subtle internal blueprint vignette */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(59, 130, 246, 0.2), transparent 66%)',
          }}
        />

        {/* Top micro telemetry bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[var(--line)] pb-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono-tech text-[11px] font-medium text-[#93C5FD]">
              {nodes.status}
            </span>
          </div>
          <span className="font-mono-tech rounded border border-[var(--line)] bg-[#060910] px-2 py-0.5 text-[10px] text-[var(--ink-soft)]">
            60 FPS · GPU
          </span>
        </div>

        {/* Kinetic Orbital Motion Graphics SVG + Satellite Nodes */}
        <div className="relative z-10 mx-auto my-2 flex aspect-square max-h-[340px] w-full items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="ylabsBeam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Core radial halo */}
            <circle cx="180" cy="180" r="105" fill="url(#coreGlow)" />

            {/* Expanding pulse rings */}
            <circle
              cx="180"
              cy="180"
              r="58"
              stroke="#38BDF8"
              strokeWidth="1.2"
              className="core-pulse-ring"
            />

            {/* Outer dashed orbit rotating clockwise */}
            <g className="orbit-ring-cw">
              <circle
                cx="180"
                cy="180"
                r="142"
                stroke="rgba(148, 184, 255, 0.16)"
                strokeWidth="1"
                strokeDasharray="4 7"
              />
              <circle cx="180" cy="38" r="4.5" fill="#60A5FA" />
              <circle cx="322" cy="180" r="3.5" fill="#38BDF8" />
              <circle cx="180" cy="322" r="4" fill="#34D399" />
              <circle cx="38" cy="180" r="3.5" fill="#FBBF24" />
            </g>

            {/* Inner precision arc rotating counter-clockwise */}
            <g className="orbit-ring-ccw">
              <circle
                cx="180"
                cy="180"
                r="98"
                stroke="rgba(96, 165, 250, 0.24)"
                strokeWidth="1.2"
                strokeDasharray="58 34 14 26"
              />
              <circle cx="278" cy="180" r="3" fill="#93C5FD" />
              <circle cx="82" cy="180" r="3" fill="#38BDF8" />
            </g>

            {/* Static cross-axis guides */}
            <line x1="180" y1="54" x2="180" y2="306" stroke="rgba(148,184,255,0.1)" strokeWidth="1" />
            <line x1="54" y1="180" x2="306" y2="180" stroke="rgba(148,184,255,0.1)" strokeWidth="1" />

            {/* Animated traveling signal packets along axes */}
            <line
              x1="180"
              y1="54"
              x2="180"
              y2="306"
              stroke="url(#ylabsBeam)"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-packet"
            />
            <line
              x1="54"
              y1="180"
              x2="306"
              y2="180"
              stroke="url(#ylabsBeam)"
              strokeWidth="2"
              strokeLinecap="round"
              className="signal-packet-delay"
            />
          </svg>

          {/* Central Floating Ylabs Core Emblem */}
          <div className="core-float absolute flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-[#60A5FA]/45 bg-[#0B1426]/95 shadow-[0_0_40px_rgba(59,130,246,0.34)] backdrop-blur-md">
            <span className="font-mono-tech text-3xl font-bold tracking-tight text-white">
              Y<span className="text-[var(--cyan)]">.</span>
            </span>
            <span className="font-mono-tech mt-0.5 text-[9.5px] font-semibold tracking-[0.2em] text-[#93C5FD]">
              LABS
            </span>
          </div>

          {/* 4 Orbiting Discipline Satellite Badges */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#60A5FA]/35 bg-[#0D1629]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-semibold text-[#DBEAFE]">
              <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
              {nodes.top}
            </span>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-emerald-400/35 bg-[#0B1822]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-semibold text-emerald-200">
              <Database className="h-3.5 w-3.5 text-emerald-400" />
              {nodes.right}
            </span>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-400/35 bg-[#19140E]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-semibold text-amber-200">
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              {nodes.bottom}
            </span>
          </div>

          <div className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-sky-400/35 bg-[#0B1626]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <span className="font-mono-tech flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
              <Layers className="h-3.5 w-3.5 text-sky-400" />
              {nodes.left}
            </span>
          </div>
        </div>

        {/* Bottom mini kinetic status strip */}
        <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-3 text-center">
          <div className="rounded-lg bg-[#070B13] py-1.5">
            <span className="font-mono-tech block text-[10px] text-[var(--ink-faint)]">MOTION</span>
            <span className="font-mono-tech text-xs font-semibold text-[#93C5FD]">outExpo</span>
          </div>
          <div className="rounded-lg bg-[#070B13] py-1.5">
            <span className="font-mono-tech block text-[10px] text-[var(--ink-faint)]">SYNC</span>
            <span className="font-mono-tech text-xs font-semibold text-emerald-300">Hybrid</span>
          </div>
          <div className="rounded-lg bg-[#070B13] py-1.5">
            <span className="font-mono-tech block text-[10px] text-[var(--ink-faint)]">BUILD</span>
            <span className="font-mono-tech text-xs font-semibold text-sky-300">Custom</span>
          </div>
        </div>
      </div>
    </div>
  );
}
