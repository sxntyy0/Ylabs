import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { HeroMotionStage } from './components/HeroMotionStage';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TechStackMarquee } from './components/TechStackMarquee';
import { Lang, YLABS_CONTACT, YLABS_CONTENT } from './data/ylabsContent';
import { useReveal } from './hooks/useReveal';

export function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const copy = YLABS_CONTENT[lang];
  const projectsHeaderReveal = useReveal();
  const closingReveal = useReveal();

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const whatsappHref = `https://wa.me/${YLABS_CONTACT.phoneRaw}?text=${encodeURIComponent(
    lang === 'es'
      ? 'Hola equipo Ylabs, vi su portafolio y me gustaría conversar sobre un proyecto.'
      : 'Hi Ylabs team, I saw your portfolio and would like to discuss a project.',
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
      {/* GPU Scroll Progress Hairline */}
      <div
        ref={progressRef}
        className="scroll-progress-bar"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      {/* Sticky frosted engineering topbar */}
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[#060910]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="btn-kinetic-ghost group flex items-center gap-2.5 focus-visible:rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#60A5FA]/40 bg-[#3B82F6]/16 font-mono-tech text-sm font-bold text-[#60A5FA] transition-transform duration-200 group-hover:rotate-[-6deg] group-hover:scale-105">
              Y
            </span>
            <span className="font-mono-tech text-base font-bold tracking-tight text-[var(--ink)]">
              Y<span className="text-[var(--accent-bright)]">labs</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
            <a
              href="#stack"
              className="nav-link-kinetic text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
            >
              {copy.nav.stack}
            </a>
            <a
              href="#proyectos"
              className="nav-link-kinetic text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
            >
              {copy.nav.projects}
            </a>
            <a
              href="#contacto"
              className="nav-link-kinetic text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)]"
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

            {/* Spring-Sliding Language Switcher */}
            <div
              className="lang-toggle-track font-mono-tech text-xs"
              role="group"
              aria-label="Cambiar idioma"
            >
              <span
                className="lang-toggle-thumb"
                data-lang={lang}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`relative z-10 cursor-pointer rounded-full px-3 py-1 font-semibold transition-colors duration-200 ${
                  lang === 'es' ? 'text-white' : 'text-[var(--ink-soft)] hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`relative z-10 cursor-pointer rounded-full px-3 py-1 font-semibold transition-colors duration-200 ${
                  lang === 'en' ? 'text-white' : 'text-[var(--ink-soft)] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Split Motion-Graphics Hero */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-[var(--line)] py-16 sm:py-24 lg:py-28"
      >
        <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="hero-orb-a pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-orb-b pointer-events-none absolute right-[-110px] bottom-[-120px] h-[440px] w-[440px] rounded-full blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <h1 className="hero-rise text-4xl leading-[1.03] font-bold text-[var(--ink)] sm:text-5xl lg:text-6xl">
                {copy.hero.headlineStart}
                <span className="text-kinetic-gradient">{copy.hero.headlineAccent}</span>
              </h1>

              <p className="hero-rise hero-d1 font-mono-tech mt-5 text-sm font-medium text-[var(--accent-bright)] sm:text-base">
                {copy.hero.role}
              </p>

              <p className="hero-rise hero-d2 mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
                {copy.hero.pitch}
              </p>

              {/* Animated Kinetic Buttons */}
              <div className="hero-rise hero-d3 mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${YLABS_CONTACT.email}`}
                  className="btn-kinetic-primary inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(59,130,246,0.34)] hover:bg-[#2563EB]"
                >
                  <Mail className="btn-icon-nudge relative z-10 h-4 w-4" strokeWidth={2} />
                  <span className="relative z-10">{copy.hero.emailCta}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic-secondary inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)]"
                >
                  <MessageCircle
                    className="btn-icon-nudge h-4 w-4 text-[var(--accent-bright)]"
                    strokeWidth={1.9}
                  />
                  <span className="tabular-nums">{copy.hero.whatsappCta}</span>
                </a>

                <a
                  href="#proyectos"
                  className="btn-kinetic-ghost inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
                >
                  {copy.hero.scrollCta}
                  <ArrowDown className="btn-icon-down h-4 w-4" />
                </a>
              </div>

              {/* Compact Studio Telemetry Strip */}
              <div className="hero-rise hero-d4 mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[var(--line)] pt-6">
                {copy.hero.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-mono-tech tabular-nums text-xl font-bold text-[var(--ink)] sm:text-2xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ink-soft)]">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Motion-Graphics Orbital Stage */}
            <div className="lg:col-span-5">
              <HeroMotionStage nodes={copy.hero.stageNodes} />
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* 3-Row Animated Tech Stack Marquee (ROSPI-style counter-scrolling motion) */}
        <TechStackMarquee
          title={copy.stackSection.title}
          subtitle={copy.stackSection.subtitle}
          badgeCount={copy.stackSection.badgeCount}
          rows={copy.stackSection.rows}
        />

        {/* Projects Case Studies with Animated Dividers */}
        <section id="proyectos" className="border-b border-[var(--line)] py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div
              ref={projectsHeaderReveal.ref}
              data-visible={projectsHeaderReveal.visible}
              className="reveal-block max-w-2xl"
            >
              <h2 className="text-3xl font-bold text-[var(--ink)] sm:text-5xl">
                {copy.projectsSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
                {copy.projectsSection.subtitle}
              </p>
            </div>

            <div className="mt-4">
              {copy.projectsSection.items.map((project) => (
                <ProjectShowcase key={project.id} project={project} />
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
                  className="btn-kinetic-primary inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(59,130,246,0.36)] hover:bg-[#2563EB]"
                >
                  <Mail className="btn-icon-nudge relative z-10 h-4 w-4" strokeWidth={2} />
                  <span className="relative z-10">{copy.closing.emailBtn}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-kinetic-secondary inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)]"
                >
                  <MessageCircle
                    className="btn-icon-nudge h-4 w-4 text-[var(--accent-bright)]"
                    strokeWidth={1.9}
                  />
                  {copy.closing.whatsappBtn}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-kinetic-secondary inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--line)] bg-[#0A0E16] px-4 py-3.5 text-sm font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="btn-icon-nudge h-4 w-4" />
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

      {/* Monospace Studio Footer */}
      <footer className="border-t border-[var(--line)] bg-[#05070C] py-7">
        <div className="font-mono-tech mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 text-xs text-[var(--ink-faint)] sm:flex-row sm:items-center sm:px-8">
          <p>{copy.footer.leftNote}</p>
          <p>{copy.footer.rightNote}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
