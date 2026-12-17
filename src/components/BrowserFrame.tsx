import { ExternalLink } from 'lucide-react';

interface BrowserFrameProps {
  url: string;
  image: string;
  alt: string;
  liveHref?: string;
  liveLabel?: string;
}

export function BrowserFrame({ url, image, alt, liveHref, liveLabel }: BrowserFrameProps) {
  return (
    <div className="browser-card overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0B0F17]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[#0E131E] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>

        <div className="font-mono-tech truncate rounded-md border border-[var(--line)] bg-[#07090E] px-3 py-1 text-[11px] text-[var(--ink-soft)]">
          {url}
        </div>

        <div className="flex min-w-[42px] justify-end">
          {liveHref && liveLabel ? (
            <a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent-bright)] transition-colors hover:text-white"
            >
              <span className="hidden sm:inline">{liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]/40" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="overflow-hidden bg-[#07090E]">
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
