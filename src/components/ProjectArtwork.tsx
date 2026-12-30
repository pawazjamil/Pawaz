import { ArrowUpRight, Database, Layers, Search, Smartphone } from 'lucide-react';
import type { ProjectModule } from '../data/portfolioData';

interface ProjectArtworkProps {
  variant: ProjectModule['artworkVariant'];
  compact?: boolean;
}

export function ProjectArtwork({ variant, compact = true }: ProjectArtworkProps) {
  const heightClass = compact ? 'aspect-[4/3]' : 'aspect-[16/10] sm:aspect-[16/9]';

  if (variant === 'discovery') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#141318] text-white ${heightClass}`}
      >
        <div
          aria-hidden="true"
          className="project-media absolute inset-0 flex flex-col justify-between p-5"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-white/55">
            <span>TUTOR FINDER</span>
            <span>01 / MATCH</span>
          </div>

          <div className="space-y-2.5 my-auto pt-2">
            <div className="flex items-center gap-2.5 rounded-[2px] border border-white/15 bg-white/[0.06] px-3 py-2">
              <Search className="h-3.5 w-3.5 text-[#a998dd]" />
              <span className="text-[11px] text-white/75">Search by subject or location</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="border border-white/12 bg-white/[0.04] p-2.5">
                <div className="h-1.5 w-10 bg-[#8d7bc5]/80 mb-2" />
                <div className="h-1.5 w-full bg-white/25 mb-1.5" />
                <div className="h-1.5 w-2/3 bg-white/15" />
              </div>
              <div className="border border-white/12 bg-white/[0.04] p-2.5">
                <div className="h-1.5 w-12 bg-white/45 mb-2" />
                <div className="h-1.5 w-full bg-white/25 mb-1.5" />
                <div className="h-1.5 w-3/4 bg-white/15" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/60">
            <span>Students &amp; Guardians</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#a998dd]" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'responsive') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#eae7f2] text-ink ${heightClass}`}
      >
        <div
          aria-hidden="true"
          className="project-media absolute inset-0 flex flex-col justify-between p-5"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle">
            <span>UI SYSTEM</span>
            <span>02 / LAYOUT</span>
          </div>

          <div className="relative flex items-end justify-center gap-3 my-auto pt-3">
            {/* Desktop frame */}
            <div className="w-[68%] rounded-[2px] border border-ink/15 bg-white p-2.5 shadow-[0_8px_18px_-12px_rgba(17,17,19,0.28)]">
              <div className="mb-2 flex items-center gap-1">
                <span className="h-1 w-6 bg-ink/70" />
                <span className="ml-auto h-1 w-3 bg-accent/70" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-8 bg-[#f3f1f8]" />
                <div className="h-8 bg-[#f3f1f8]" />
                <div className="h-8 bg-[#f3f1f8]" />
              </div>
              <div className="mt-2 h-1.5 w-3/4 bg-ink/15" />
            </div>

            {/* Mobile frame */}
            <div className="w-[26%] rounded-[2px] border border-ink/20 bg-white p-2 shadow-[0_8px_18px_-10px_rgba(17,17,19,0.3)]">
              <div className="mx-auto mb-1.5 h-1 w-5 bg-accent/75" />
              <div className="space-y-1.5">
                <div className="h-4 bg-[#f3f1f8]" />
                <div className="h-4 bg-[#f3f1f8]" />
                <div className="h-2.5 bg-ink/80" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink/10 pt-2.5 text-[11px] text-ink-muted">
            <span>Tailwind CSS Grid</span>
            <Smartphone className="h-3.5 w-3.5 text-accent" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'backend') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#1b1a22] text-white ${heightClass}`}
      >
        <div
          aria-hidden="true"
          className="project-media absolute inset-0 flex flex-col justify-between p-5"
        >
          <div className="flex items-center justify-between text-[11px] font-mono text-white/55">
            <span>NODE + MONGO</span>
            <span>03 / API</span>
          </div>

          <div className="my-auto space-y-2 py-2 font-mono text-[10px]">
            <div className="flex items-center justify-between border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <span className="text-[#b8a8e8]">GET</span>
              <span className="text-white/80">/tutors</span>
              <span className="text-white/45">read</span>
            </div>
            <div className="flex items-center justify-between border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <span className="text-[#b8a8e8]">POST</span>
              <span className="text-white/80">/requests</span>
              <span className="text-white/45">store</span>
            </div>
            <div className="flex items-center justify-between border border-white/12 bg-white/[0.04] px-3 py-1.5">
              <span className="text-[#b8a8e8]">PATCH</span>
              <span className="text-white/80">/profiles</span>
              <span className="text-white/45">update</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-white/60">
            <span>Document Persistence</span>
            <Database className="h-3.5 w-3.5 text-[#a998dd]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#f2f0f7] text-ink ${heightClass}`}
    >
      <div
        aria-hidden="true"
        className="project-media absolute inset-0 flex flex-col justify-between p-5"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-ink-subtle">
          <span>DATA SYNC</span>
          <span>04 / CACHE</span>
        </div>

        <div className="my-auto py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 border border-ink/12 bg-white px-2.5 py-3 text-center">
              <p className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle">
                Fetch
              </p>
              <div className="mx-auto mt-1.5 h-1 w-8 bg-ink/20" />
            </div>
            <span className="h-px w-3 bg-accent/60 shrink-0" />
            <div className="flex-1 border border-accent/35 bg-white px-2.5 py-3 text-center shadow-[0_6px_16px_-10px_rgba(104,87,155,0.45)]">
              <p className="text-[10px] font-mono uppercase tracking-wider text-accent">
                Cache
              </p>
              <div className="mx-auto mt-1.5 h-1 w-8 bg-accent/70" />
            </div>
            <span className="h-px w-3 bg-accent/60 shrink-0" />
            <div className="flex-1 border border-ink/12 bg-white px-2.5 py-3 text-center">
              <p className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle">
                Sync
              </p>
              <div className="mx-auto mt-1.5 h-1 w-8 bg-ink/20" />
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-ink-muted">
            TanStack Query server-state cycle
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 pt-2.5 text-[11px] text-ink-muted">
          <span>Consistent Updates</span>
          <Layers className="h-3.5 w-3.5 text-accent" />
        </div>
      </div>
    </div>
  );
}
