import { ArrowRight } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  content: LocalizedContent['hero'];
  onStartProject: () => void;
  onMeetTeam: () => void;
}

export function HeroSection({ content, onStartProject, onMeetTeam }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6 sm:space-y-7">
          <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6B6760]">
            {content.kicker}
          </p>

          <h1 className="font-display font-bold text-[clamp(2.45rem,4.5vw,4.15rem)] leading-[1.06] tracking-[-0.03em] text-[#171717] [text-wrap:balance]">
            <span>{content.headingLine1}</span>
            <span className="text-[#B58C72]">{content.headingAccent}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#5C5B57] leading-[1.65] max-w-xl">
            {content.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-sm sm:text-[15px] font-medium px-6 sm:px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72]"
            >
              <span>{content.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onMeetTeam}
              className="inline-flex items-center justify-center bg-white hover:bg-[#F3EFE9] text-[#171717] text-sm sm:text-[15px] font-medium px-6 sm:px-7 py-3.5 rounded-full border border-[#DDD8CE] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72]"
            >
              {content.secondaryCta}
            </button>
          </div>
        </div>

        {/* Right Column: Large Organic Asymmetrical Blob Portrait */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[540px] aspect-[10/11] flex items-center justify-center">
            {/* Soft warm beige organic silhouette backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-3 sm:inset-4 bg-[#EDE5DA] organic-blob-backdrop translate-x-3 translate-y-3 transition-transform duration-500"
            />

            {/* Main organic clipped portrait */}
            <div className="relative w-full h-full overflow-hidden organic-blob shadow-[0_24px_60px_-20px_rgba(23,23,23,0.16)] bg-[#E8E2D7] animate-gentle-float group">
              <SafeImage
                src="/src/assets/images/hero_creative_portrait_1797003256177.jpg"
                alt={content.imageAlt}
                fallbackTitle="NOVA Studio"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
