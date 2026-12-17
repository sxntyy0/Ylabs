import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Copy,
  Cpu,
  Database,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { BrowserFrame } from './components/BrowserFrame';
import { Lang, StackCategory, YLABS_CONTACT, YLABS_CONTENT } from './data/ylabsContent';

function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function getStackIcon(id: StackCategory['id']) {
  switch (id) {
    case 'frontend':
      return Code2;
    case 'systems':
      return Database;
    case 'cloud':
      return Cloud;
    default:
      return Cpu;
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copy = YLABS_CONTENT[lang];
  const stackReveal = useReveal();
  const projectsHeaderReveal = useReveal();
  const closingReveal = useReveal();

  const whatsappHref = `https://wa.me/${YLABS_CONTACT.phoneRaw}?text=${encodeURIComponent(
    lang === 'es'
      ? 'Hola Santiago (Ylabs), vi tu portafolio y me gustaría conversar sobre un proyecto.'
      : 'Hi Santiago (Ylabs), I saw your portfolio and would like to discuss a project.',
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(YLABS_CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard rejection
    }
  };

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--ink)]">
      {/* Sticky frosted engineering topbar */}
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[#07090E]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 focus-visible:rounded-md">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#60A5FA]/35 bg-[#3B82F6]/15 font-mono-tech text-sm font-bold text-[#60A5FA]">
              Y
            </span>
            <span className="font-mono-tech text-base font-bold tracking-tight text-[var(--ink)]">
              Y<span className="text-[var(--accent-bright)]">labs</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
            <a
              href="#proyectos"
              className="text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
            >
              {copy.nav.projects}
            </a>
            <a
              href="#stack"
              className="text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
            >
              {copy.nav.stack}
            </a>
            <a
              href="#contacto"
              className="text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
            >
              {copy.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--ink-soft)] sm:inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{copy.nav.availability}</span>
            </div>

            <div
              className="font-mono-tech inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-0.5 text-xs"
              role="group"
              aria-label="Cambiar idioma"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`btn-tactile cursor-pointer rounded-full px-2.5 py-1 font-semibold ${
                  lang === 'es'
                    ? 'bg-[var(--accent)] text-white shadow-[0_0_0_3px_var(--accent-halo)]'
                    : 'text-[var(--ink-soft)] hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`btn-tactile cursor-pointer rounded-full px-2.5 py-1 font-semibold ${
                  lang === 'en'
                    ? 'bg-[var(--accent)] text-white shadow-[0_0_0_3px_var(--accent-halo)]'
                    : 'text-[var(--ink-soft)] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden border-b border-[var(--line)] py-20 sm:py-28">
        <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="hero-spotlight pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="hero-rise text-4xl leading-[1.03] font-bold text-[var(--ink)] sm:text-6xl">
              {copy.hero.headline}
            </h1>

            <p className="hero-rise hero-d1 font-mono-tech mt-4 text-sm font-medium text-[var(--accent-bright)] sm:text-base">
              {copy.hero.role}
            </p>

            <p className="hero-rise hero-d2 mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
              {copy.hero.pitch}
            </p>

            <div className="hero-rise hero-d3 mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${YLABS_CONTACT.email}`}
                className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.32)] hover:bg-[#2563EB]"
              >
                <Mail className="h-4 w-4" strokeWidth={2} />
                {copy.hero.emailCta}
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)] hover:border-[#60A5FA]/50 hover:bg-[var(--surface-2)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--accent-bright)]" strokeWidth={1.9} />
                <span className="tabular-nums">{copy.hero.whatsappCta}</span>
              </a>

              <a
                href="#proyectos"
                className="btn-tactile inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
              >
                {copy.hero.scrollCta}
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* Stack Section */}
        <section id="stack" className="border-b border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div
              ref={stackReveal.ref}
              data-visible={stackReveal.visible}
              className="reveal-block max-w-2xl"
            >
              <h2 className="text-3xl font-bold text-[var(--ink)] sm:text-4xl">
                {copy.stackSection.title}
              </h2>
              <p className="mt-3 text-base text-[var(--ink-soft)]">{copy.stackSection.subtitle}</p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {copy.stackSection.categories.map((cat) => {
                const Icon = getStackIcon(cat.id);
                return (
                  <div
                    key={cat.id}
                    className="stack-card rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#60A5FA]/25 bg-[var(--accent-deep)] text-[var(--accent-bright)]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <h3 className="text-lg font-semibold text-[var(--ink)]">{cat.title}</h3>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {cat.primary.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech rounded-full border border-[#60A5FA]/35 bg-[var(--accent-deep)] px-3 py-1 text-xs font-medium text-[#BFDBFE]"
                        >
                          {item}
                        </span>
                      ))}
                      {cat.secondary.map((item) => (
                        <span
                          key={item}
                          className="font-mono-tech rounded-full border border-[var(--line)] bg-[#080B12] px-3 py-1 text-xs text-[var(--ink-soft)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Case Studies */}
        <section id="proyectos" className="border-b border-[var(--line)] py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div
              ref={projectsHeaderReveal.ref}
              data-visible={projectsHeaderReveal.visible}
              className="reveal-block max-w-2xl"
            >
              <h2 className="text-3xl font-bold text-[var(--ink)] sm:text-4xl">
                {copy.projectsSection.title}
              </h2>
              <p className="mt-3 text-base text-[var(--ink-soft)]">
                {copy.projectsSection.subtitle}
              </p>
            </div>

            <div className="mt-14 space-y-20">
              {copy.projectsSection.items.map((project) => (
                <article
                  key={project.id}
                  className="border-t border-[var(--line)] pt-12 first:border-t-0 first:pt-0"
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
                        className="btn-tactile inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#60A5FA]/35 bg-[var(--accent-deep)] px-4 py-2 text-xs font-semibold text-[#BFDBFE] hover:border-[#60A5FA] hover:text-white"
                      >
                        {project.liveLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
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

                  <div className="mt-7">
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

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {project.decisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="decision-card rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200"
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
              ))}
            </div>
          </div>
        </section>

        {/* Closing Contact Section */}
        <section id="contacto" className="closing-glow relative py-24 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div
              ref={closingReveal.ref}
              data-visible={closingReveal.visible}
              className="reveal-block max-w-2xl"
            >
              <h2 className="text-3xl font-bold text-[var(--ink)] sm:text-5xl">
                {copy.closing.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
                {copy.closing.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${YLABS_CONTACT.email}`}
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(59,130,246,0.34)] hover:bg-[#2563EB]"
                >
                  <Mail className="h-4 w-4" strokeWidth={2} />
                  {copy.closing.emailBtn}
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)] hover:border-[#60A5FA]/50 hover:bg-[var(--surface-2)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--accent-bright)]" strokeWidth={1.9} />
                  {copy.closing.whatsappBtn}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--line)] bg-[#0A0E16] px-4 py-3.5 text-sm font-medium text-[var(--ink-soft)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copiedEmail ? copy.closing.copied : copy.closing.copyEmail}</span>
                </button>
              </div>

              <div className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--ink-faint)]">
                <span>{YLABS_CONTACT.email}</span>
                <span className="tabular-nums">+58 {YLABS_CONTACT.phoneDisplay}</span>
                <span>{lang === 'es' ? YLABS_CONTACT.locationEs : YLABS_CONTACT.locationEn}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal single-line monospace footer */}
      <footer className="border-t border-[var(--line)] bg-[#06080C] py-7">
        <div className="font-mono-tech mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 text-xs text-[var(--ink-faint)] sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} Ylabs · {YLABS_CONTACT.founder}
          </p>
          <p>{copy.footer.rightNote}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
