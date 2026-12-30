import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Globe,
  Mail,
  MapPin,
  RotateCcw,
  Users,
} from 'lucide-react';
import {
  COMPETENCIES,
  KEY_HIGHLIGHTS,
  LANGUAGES,
  NAV_ITEMS,
  PROFILE,
  PROJECT_META,
  PROJECT_MODULES,
  REFERENCES,
  TECHNOLOGY_FILTERS,
  type Competency,
  type ProjectCategory,
  type ProjectModule,
} from './data/portfolioData';
import {
  useActiveSection,
  useHeroParallax,
  usePrefersReducedMotion,
  useScrollMetrics,
} from './hooks/useMotion';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { EducationTimeline } from './components/EducationTimeline';
import {
  AnimatedBar,
  CountUp,
  MarqueeRibbon,
  SpotlightCard,
} from './components/MotionEffects';

const MARQUEE_ITEMS = [
  'Software Engineering',
  'Full-Stack Web Development',
  'ICT & MIS Solutions',
  'Database Management',
  'Machine Learning',
  'Community Digital Services',
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Modules' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'data', label: 'Data Flow' },
];

function CompetencyIcon({ icon }: { icon: Competency['icon'] }) {
  const iconClass = 'h-6 w-6 text-accent';
  switch (icon) {
    case 'code':
      return <Code2 className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export default function App() {
  const [revealArmed, setRevealArmed] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [techFilter, setTechFilter] = useState<string>('all');
  const [selectedModule, setSelectedModule] = useState<ProjectModule | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const { scrollProgress, showBackToTop } = useScrollMetrics();
  const activeSection = useActiveSection(SECTION_IDS);
  const heroScrollY = useHeroParallax();

  useEffect(() => {
    // Enable scroll-reveal hidden initial state only after hydration so SSR/no-JS stays visible
    setRevealArmed(true);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      const navbarOffset = 76;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navbarOffset);
      window.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback gracefully without alerts if clipboard is blocked
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  }, []);

  const filteredModules = useMemo(() => {
    return PROJECT_MODULES.filter((mod) => {
      const matchesCategory = projectFilter === 'all' || mod.category === projectFilter;
      const matchesTech = techFilter === 'all' || mod.tools.includes(techFilter);
      return matchesCategory && matchesTech;
    });
  }, [projectFilter, techFilter]);

  const hasActiveFilters = projectFilter !== 'all' || techFilter !== 'all';

  const resetFilters = useCallback(() => {
    setProjectFilter('all');
    setTechFilter('all');
  }, []);

  const handleTechToggle = useCallback((tool: string) => {
    setTechFilter((prev) => (prev === tool ? 'all' : tool));
  }, []);

  const activeCategoryLabel =
    PROJECT_FILTERS.find((tab) => tab.id === projectFilter)?.label ?? 'All Modules';

  return (
    <div className={`min-h-screen bg-white text-ink ${revealArmed ? 'reveal-armed' : ''}`}>
      {/* Thin scroll progress bar pinned to top */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2.5px] pointer-events-none bg-transparent"
      >
        <div
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: 'left center',
          }}
          className="h-full w-full bg-accent transition-transform duration-75 ease-out will-change-transform"
        />
      </div>

      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main id="main-content" className="pt-16">
        {/* ================= HERO ================= */}
        <section
          id="home"
          className="relative overflow-x-clip bg-white pt-10 pb-0 sm:pt-12 lg:pt-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left editorial typographic column */}
              <div className="min-w-0 pb-4 lg:col-span-6 lg:pb-16">
                <p
                  style={{ '--hero-delay': '40ms' } as CSSProperties}
                  className="hero-stagger text-xs font-semibold uppercase tracking-[0.18em] text-accent"
                >
                  Hi, I&apos;m {PROFILE.name}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ink [text-wrap:balance]">
                  <span className="text-mask-line">
                    <span
                      style={{ '--hero-delay': '110ms' } as CSSProperties}
                      className="text-mask-inner"
                    >
                      Engineering Systems
                    </span>
                  </span>
                  <span className="text-mask-line">
                    <span
                      style={{ '--hero-delay': '210ms' } as CSSProperties}
                      className="text-mask-inner"
                    >
                      That Serve{' '}
                      <em className="accent-headline-word font-display italic font-normal">
                        Real Communities.
                      </em>
                    </span>
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  style={{ '--hero-delay': '290ms' } as CSSProperties}
                  className="hero-stagger mt-6 h-px w-12 bg-ink/70"
                />

                <p
                  style={{ '--hero-delay': '340ms' } as CSSProperties}
                  className="hero-stagger mt-5 max-w-lg text-[15px] leading-[1.7] text-ink-muted sm:text-base"
                >
                  {PROFILE.heroSummary}
                </p>

                <div
                  style={{ '--hero-delay': '420ms' } as CSSProperties}
                  className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection('project')}
                    className="btn-arrow-nudge inline-flex min-h-[46px] items-center gap-2.5 rounded-[2px] bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap btn-primary-glow"
                  >
                    <span>View My Project</span>
                    <ArrowRight className="arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={PROFILE.cvUrl}
                    download="Pawaz_Jamil_CV.pdf"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] border border-ink/25 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink whitespace-nowrap btn-secondary-glow"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>

                <div
                  style={{ '--hero-delay': '420ms' } as CSSProperties}
                  className="hero-stagger mt-10 hidden lg:block"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection('skills')}
                    className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-subtle transition-colors hover:text-accent"
                  >
                    <span>Scroll Down</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right editorial portrait composition (blended seamlessly over lavender halo + dot matrix + circular seal) */}
              <div
                style={{ '--hero-delay': '260ms' } as CSSProperties}
                className="hero-stagger relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
              >
                <div className="relative isolate flex w-full items-end justify-center pt-4 sm:pt-6 lg:pt-8">
                  {/* Soft organic lavender backdrop halo with subtle scroll parallax */}
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(0, ${heroScrollY * 0.08}px, 0)`,
                    }}
                    className="halo-ambient absolute inset-x-4 bottom-0 top-6 rounded-[46%_54%_0%_0%/52%_48%_0%_0%] bg-surface-halo will-change-transform sm:inset-x-8 sm:top-8 lg:inset-x-10"
                  />

                  {/* Subtle dot grid pattern on bottom-right with opposing parallax */}
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(0, ${heroScrollY * -0.06}px, 0)`,
                    }}
                    className="hero-dot-grid absolute bottom-2 right-0 h-28 w-28 will-change-transform sm:h-36 sm:w-36"
                  />

                  {/* Circular editorial seal (top right) */}
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(0, ${heroScrollY * 0.04}px, 0)`,
                    }}
                    className="seal-badge absolute right-0 top-2 z-20 flex h-20 w-20 items-center justify-center rounded-full border border-hairline bg-white/95 shadow-[0_8px_24px_-12px_rgba(17,17,19,0.18)] will-change-transform sm:right-2 sm:top-4 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
                  >
                    <svg
                      viewBox="0 0 120 120"
                      className="emblem-ring h-full w-full p-1"
                    >
                      <defs>
                        <path
                          id="sealPath"
                          d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                        />
                      </defs>
                      <text
                        fill="#52525B"
                        fontSize="9.2"
                        fontWeight="600"
                        letterSpacing="2.4"
                      >
                        <textPath href="#sealPath">
                          PAWAZ JAMIL · SOFTWARE ENGINEER ·
                        </textPath>
                      </text>
                    </svg>
                    <span className="absolute font-display text-base italic text-accent sm:text-lg lg:text-xl">
                      PJ.
                    </span>
                  </div>

                  {/* Seamless blended monochrome portrait anchored flush to baseline */}
                  <div
                    className={`project-card relative z-10 w-full max-w-[440px] overflow-hidden sm:max-w-[480px] lg:max-w-[540px] ${
                      !photoError ? 'mix-blend-multiply' : ''
                    }`}
                  >
                    {!photoError ? (
                      <img
                        src={PROFILE.photoUrl}
                        alt={`${PROFILE.name}, ${PROFILE.shortRole}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="project-media -mb-[3.4%] block h-auto w-full select-none object-cover object-top"
                        style={{ transformOrigin: 'bottom center' }}
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#141318] p-8 text-center text-white">
                        <span className="font-display text-6xl font-medium tracking-tight">
                          PJ
                        </span>
                        <p className="mt-2 font-display text-lg italic text-[#c4b6ef]">
                          {PROFILE.shortRole}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CORE COMPETENCIES STRIP ================= */}
        <section
          id="skills"
          className="bg-white pb-8 pt-0 sm:pb-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="bg-surface px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
              <Reveal>
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      Core Competencies
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                      Technical Foundations
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm text-ink-muted">
                    Balanced engineering skills across software development, databases, machine learning, and field collaboration.
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {COMPETENCIES.map((skill, idx) => (
                  <Reveal key={skill.id} delay={idx * 65}>
                    <SpotlightCard className="flex h-full flex-col rounded-[2px] border border-hairline/90 bg-white p-5">
                      <div className="skill-icon-wrap relative z-10 mb-4 inline-flex h-10 w-10 items-center justify-center bg-surface-halo/70">
                        <CompetencyIcon icon={skill.icon} />
                      </div>
                      <h3 className="relative z-10 text-xs font-bold uppercase tracking-[0.1em] text-ink">
                        {skill.title}
                      </h3>
                      <p className="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                        {skill.summary}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDITORIAL MARQUEE DIVIDER ================= */}
        <MarqueeRibbon items={MARQUEE_ITEMS} />

        {/* ================= FEATURED PROJECT ================= */}
        <section
          id="project"
          className="bg-white py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Featured Project <span aria-hidden="true">·</span> {PROJECT_META.type}
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[42px] sm:leading-[1.1]">
                    {PROJECT_META.title}
                  </h2>
                </div>

                {/* Functional module filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter project modules"
                  className="inline-flex flex-wrap items-center gap-1 self-start rounded-[2px] bg-surface p-1 md:self-auto"
                >
                  {PROJECT_FILTERS.map((tab) => {
                    const active = projectFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setProjectFilter(tab.id)}
                        className={`filter-btn-hover min-h-[38px] rounded-[2px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          active
                            ? 'bg-white text-ink shadow-[0_2px_8px_-4px_rgba(17,17,19,0.2)]'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div aria-hidden="true" className="scroll-rule mt-6" />
              {/* Interactive technology filter bar combined with category tabs */}
              <div className="flex flex-col gap-3 pt-5 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="group"
                  aria-label="Filter project modules by technology"
                  className="flex flex-wrap items-center gap-2"
                >
                  <span className="mr-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Tools
                  </span>
                  <button
                    type="button"
                    aria-pressed={techFilter === 'all'}
                    onClick={() => setTechFilter('all')}
                    className={`filter-btn-hover min-h-[38px] rounded-[2px] border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                      techFilter === 'all'
                        ? 'border-accent bg-accent text-white shadow-[0_6px_18px_-10px_rgba(104,87,155,0.65)]'
                        : 'border-hairline bg-white text-ink-muted hover:border-accent/50 hover:text-ink'
                    }`}
                  >
                    All Tools
                  </button>
                  {TECHNOLOGY_FILTERS.map((tool) => {
                    const active = techFilter === tool;
                    return (
                      <button
                        key={tool}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleTechToggle(tool)}
                        className={`filter-btn-hover min-h-[38px] rounded-[2px] border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          active
                            ? 'border-accent bg-accent text-white shadow-[0_6px_18px_-10px_rgba(104,87,155,0.65)]'
                            : 'border-hairline bg-white text-ink-muted hover:border-accent/50 hover:text-ink'
                        }`}
                      >
                        {tool}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-4 text-xs text-ink-subtle">
                  <span className="font-mono tabular-nums" aria-live="polite">
                    Showing {filteredModules.length} of {PROJECT_MODULES.length} modules
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-accent whitespace-nowrap transition-colors hover:text-accent-hover"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Responsive project module grid: 1 col phone → 2 col tablet → 4 col desktop */}
            {filteredModules.length > 0 ? (
              <div
                key={`${projectFilter}-${techFilter}`}
                className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                {filteredModules.map((mod, idx) => (
                  <div
                    key={mod.id}
                    style={{ '--filter-delay': `${idx * 45}ms` } as CSSProperties}
                    className="filter-card-enter"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedModule(mod)}
                      className="project-card interactive-card group relative flex h-full w-full flex-col overflow-hidden rounded-[2px] border border-hairline bg-white text-left"
                    >
                      <ProjectArtwork variant={mod.artworkVariant} />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-xs font-bold uppercase tracking-[0.09em] text-ink transition-colors group-hover:text-accent">
                            {mod.title}
                          </h3>
                          <ArrowRight
                            className="card-inspect-cue mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-xs text-ink-muted">
                          {mod.subtitle} <span aria-hidden="true">·</span> {mod.stackLabel}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="card-accent-bar h-[2px] w-full bg-accent"
                      />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="filter-card-enter mt-8 flex flex-col items-center justify-center rounded-[2px] border border-hairline bg-surface px-6 py-12 text-center">
                <p className="font-display text-2xl font-medium text-ink sm:text-[28px]">
                  No matching modules found
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                  Nothing in <span className="font-semibold text-ink">{activeCategoryLabel}</span> uses{' '}
                  <span className="font-semibold text-ink">{techFilter}</span>. Try clearing one filter or viewing all modules.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-ink px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white btn-primary-glow"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              </div>
            )}

            {/* Clean editorial breakdown of exact CV project bullets */}
            <Reveal delay={80}>
              <div className="mt-12">
                <div aria-hidden="true" className="scroll-rule mb-8" />
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-medium text-ink">
                      Project Summary
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Stack: {PROJECT_META.stack.join(' · ')}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {PROJECT_META.highlights.map((bullet, idx) => (
                        <li key={bullet}>
                          <Reveal delay={idx * 65}>
                            <div className="summary-row flex items-start gap-3 border-b border-hairline/80 pb-4 text-sm leading-relaxed text-ink-muted">
                              <span className="font-mono text-xs font-medium tabular-nums text-accent">
                                0{idx + 1}.
                              </span>
                              <span>{bullet}</span>
                            </div>
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= ABOUT / CAREER OBJECTIVE ================= */}
        <section
          id="about"
          className="bg-surface py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left statement & exact career objective */}
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Career Objective
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium leading-[1.15] tracking-tight text-ink sm:text-[40px] [text-wrap:balance]">
                    Software is not just what it builds, it&apos;s the communities it helps.
                  </h2>
                  <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-ink-muted">
                    {PROFILE.careerObjective}
                  </p>
                  <div className="mt-6">
                    <p className="font-display text-3xl italic text-accent">
                      Pawaz Jamil
                    </p>
                  </div>
                  <div className="mt-7">
                    <a
                      href={PROFILE.cvUrl}
                      download="Pawaz_Jamil_CV.pdf"
                      className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[2px] border border-ink/25 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink btn-secondary-glow"
                    >
                      <span>Download CV</span>
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </div>

              {/* Right tabular facts list (mirroring reference right stats rail) */}
              <div className="lg:col-span-5">
                <Reveal delay={100}>
                  <dl className="divide-y divide-hairline border-y border-hairline">
                    {KEY_HIGHLIGHTS.map((item) => {
                      const numericVal = parseInt(item.value, 10);
                      const padLength = item.value.startsWith('0') ? item.value.length : 0;
                      return (
                        <div
                          key={item.label}
                          className="group flex items-baseline justify-between gap-4 py-5 transition-colors hover:bg-white/60 sm:px-2"
                        >
                          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted transition-colors group-hover:text-ink">
                            {item.label}
                          </dt>
                          <dd className="font-display text-4xl font-medium tabular-nums text-ink transition-colors group-hover:text-accent">
                            <CountUp value={numericVal} padLength={padLength} />
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION TIMELINE ================= */}
        <section
          id="education"
          className="bg-white py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Academic Background
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[42px]">
                  Education &amp; Training
                </h2>
              </div>
            </Reveal>

            <EducationTimeline />

            {/* Languages & References two-column quiet band */}
            <div className="mt-16 grid gap-12 border-t border-hairline pt-14 md:grid-cols-2 lg:gap-16">
              <Reveal>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Languages
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl">
                    Communication
                  </h3>
                  <ul className="mt-6 space-y-5">
                    {LANGUAGES.map((lang) => (
                      <li key={lang.name}>
                        <div className="flex items-baseline justify-between gap-4 text-sm">
                          <span className="font-semibold text-ink">{lang.name}</span>
                          <span className="text-ink-muted">{lang.proficiency}</span>
                        </div>
                        <AnimatedBar percent={lang.levelPercent} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    References
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl">
                    Available on Request
                  </h3>
                  <div className="mt-6 divide-y divide-hairline border-y border-hairline">
                    {REFERENCES.map((refItem) => (
                      <div key={refItem.label} className="ref-row -mx-3 rounded-[2px] px-3 py-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                          {refItem.label}
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink/85">
                          {refItem.department}
                        </p>
                        <p className="text-sm text-ink-muted">{refItem.institution}</p>
                        <p className="mt-1 text-xs text-ink-subtle">{refItem.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= CONTACT CTA BANNER ================= */}
        <section
          id="contact"
          className="bg-white pb-12 pt-4 sm:pb-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal variant="scale">
              <SpotlightCard className="flex flex-col gap-6 rounded-[2px] bg-surface-lavender px-6 py-9 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative z-10 max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Open to Entry-Level ICT, MIS &amp; Data Roles
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl font-medium leading-tight text-ink sm:text-[38px] [text-wrap:balance]">
                    Let&apos;s Create Something Meaningful Together.
                  </h2>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-arrow-nudge inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white whitespace-nowrap btn-primary-glow"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                    <ArrowRight className="arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-ink/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink whitespace-nowrap btn-secondary-glow"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-hairline bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-display text-2xl font-semibold text-ink">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink-muted">
                {PROFILE.shortRole}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {PROFILE.tagline}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="link-underline transition-colors hover:text-accent"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                Core Areas
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>Web Development</li>
                <li>Database Management</li>
                <li>Data &amp; Machine Learning</li>
                <li>ICT &amp; MIS Solutions</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                Contact
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="link-underline inline-flex items-center gap-2 break-all transition-colors hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </li>
                <li>
                  <a
                    href={PROFILE.cvUrl}
                    download="Pawaz_Jamil_CV.pdf"
                    className="link-underline inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Download className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Download Full CV (PDF)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-hairline pt-6 text-center text-xs text-ink-subtle">
            © 2026 {PROFILE.name}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Back-to-top floating button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`back-to-top fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white text-ink shadow-[0_10px_28px_-12px_rgba(17,17,19,0.28)] hover:border-accent hover:text-accent ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Project module detail modal */}
      <ProjectModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
      />
    </div>
  );
}
