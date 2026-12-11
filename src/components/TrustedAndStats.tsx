import { useEffect, useRef, useState } from 'react';
import type { LocalizedContent, StatItem } from '../data/content';

interface TrustedAndStatsProps {
  trusted: LocalizedContent['trusted'];
  stats: StatItem[];
}

function AnimatedStatNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function TrustedAndStats({ trusted, stats }: TrustedAndStatsProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-16 sm:pb-24 space-y-10 sm:space-y-12">
      {/* Trusted By Strip */}
      <section aria-label={trusted.label} className="pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[#E6E2DA] pt-8">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#78746C] shrink-0">
            {trusted.label}
          </p>
          <ul className="flex flex-wrap items-center justify-between sm:justify-end gap-x-8 gap-y-4 sm:gap-x-12 lg:gap-x-16 flex-1">
            {trusted.brands.map((brand) => (
              <li
                key={brand}
                className="font-display font-bold text-lg sm:text-xl tracking-[0.22em] text-[#8E8980] hover:text-[#171717] transition-colors select-none"
              >
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Black Rounded Statistics Card */}
      <section
        ref={sectionRef}
        aria-label="Agency statistics"
        className="bg-[#171717] text-[#FAF9F6] rounded-[28px] sm:rounded-[32px] px-4 py-10 sm:px-8 sm:py-12 lg:py-14 shadow-[0_24px_60px_-28px_rgba(23,23,23,0.45)]"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center text-center px-4 py-6 lg:py-2 ${
                idx % 2 === 1 ? 'border-l border-neutral-800 lg:border-l-0' : ''
              } ${idx < 2 ? 'border-t-0' : ''}`}
            >
              <div className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-none tracking-tight text-[#B58C72]">
                <AnimatedStatNumber target={stat.target} suffix={stat.suffix} active={hasEntered} />
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium text-neutral-300 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
