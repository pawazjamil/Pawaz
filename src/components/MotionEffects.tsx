import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';

/* Animated tabular counter that counts up smoothly once scrolled into view */
interface CountUpProps {
  value: number;
  padLength?: number;
  duration?: number;
  className?: string;
}

export function CountUp({
  value,
  padLength = 0,
  duration = 950,
  className = '',
}: CountUpProps) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const startValue = value >= 1900 ? value - 24 : 0;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(startValue + (value - startValue) * eased);
        setDisplay(current);
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      setDisplay(startValue);
      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    const safety = window.setTimeout(() => {
      setDisplay(value);
      observer.disconnect();
    }, 2400);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [value, duration, reducedMotion]);

  const formatted = padLength > 0 ? String(display).padStart(padLength, '0') : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
    </span>
  );
}

/* Interactive cursor-tracking subtle spotlight card (pointer-only, zero layout shift) */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  }, []);

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card interactive-card ${className}`}
    >
      {children}
    </article>
  );
}

/* Smooth editorial marquee divider ribbon that pauses gently on hover */
interface MarqueeRibbonProps {
  items: readonly string[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper relative overflow-hidden border-y border-hairline bg-white py-3.5 select-none"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="flex items-center gap-8 whitespace-nowrap font-display text-lg italic tracking-wide text-ink-muted/85 sm:text-xl"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-accent/55" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Scroll-triggered horizontal fill bar for language proficiencies */
interface AnimatedBarProps {
  percent: number;
}

export function AnimatedBar({ percent }: AnimatedBarProps) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setFilled(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    const safety = window.setTimeout(() => {
      setFilled(true);
      observer.disconnect();
    }, 2000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [reducedMotion]);

  const scale = filled ? percent / 100 : 0;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mt-2 h-[3px] w-full overflow-hidden bg-hairline"
    >
      <div
        style={{
          transform: `scaleX(${scale})`,
          transformOrigin: 'left center',
        }}
        className="h-full w-full bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </div>
  );
}
