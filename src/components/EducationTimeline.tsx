import { useRef } from 'react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { useTimelineProgress } from '../hooks/useMotion';
import { Reveal } from './Reveal';

export function EducationTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progress = useTimelineProgress(timelineRef);

  return (
    <div ref={timelineRef} className="relative pl-8 sm:pl-12">
      {/* Background static hairline track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-hairline sm:left-[15px]"
      />

      {/* Self-drawing scroll-linked iris-violet line (compositor transform: scaleY) */}
      <div
        aria-hidden="true"
        style={{
          transform: `scaleY(${progress})`,
          transformOrigin: 'top center',
        }}
        className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-accent transition-transform duration-75 ease-out will-change-transform sm:left-[15px]"
      />

      <ol className="space-y-10 sm:space-y-12">
        {EDUCATION_TIMELINE.map((item, idx) => {
          const threshold =
            EDUCATION_TIMELINE.length > 1 ? idx / (EDUCATION_TIMELINE.length - 0.35) : 0;
          const reached = progress >= threshold;

          return (
            <li key={item.id} className="relative">
              {/* Node marker on timeline axis */}
              <span
                aria-hidden="true"
                className={`absolute -left-[27px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-[background-color,border-color,transform] duration-300 sm:-left-[39px] ${
                  reached
                    ? 'scale-110 border-accent bg-accent'
                    : 'scale-95 border-hairline bg-white'
                }`}
              />

              <Reveal delay={idx * 75}>
                <article className="timeline-entry group rounded-[2px] border-b border-hairline px-3 py-4 -mx-3 last:border-b-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-2xl font-medium text-ink transition-colors duration-200 group-hover:text-accent sm:text-[26px]">
                      {item.degree}
                    </h3>
                    <span className="font-mono text-xs font-medium tabular-nums text-accent shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-muted">
                    <span className="font-medium text-ink/85">{item.institution}</span>
                    <span aria-hidden="true" className="text-ink-subtle">
                      ·
                    </span>
                    <span className="font-mono text-xs tabular-nums text-ink-subtle">
                      {item.gradeNote}
                    </span>
                  </div>

                  <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
                    {item.details}
                  </p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
