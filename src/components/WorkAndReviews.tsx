import { useEffect, useState } from 'react';
import { ArrowUpRight, Star, X } from 'lucide-react';
import type { LocalizedContent, ProjectItem } from '../data/content';
import { SafeImage } from './SafeImage';

interface WorkAndReviewsProps {
  work: LocalizedContent['work'];
  reviews: LocalizedContent['reviews'];
  activeFilter: 'all' | 'web' | 'branding' | 'strategy';
  onFilterChange: (filter: 'all' | 'web' | 'branding' | 'strategy') => void;
  onStartSimilar: (projectTitle: string) => void;
}

export function WorkAndReviews({
  work,
  reviews,
  activeFilter,
  onFilterChange,
  onStartSimilar,
}: WorkAndReviewsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? work.items
      : work.items.filter((item) => item.categoryKey === activeFilter);

  return (
    <>
      {/* Selected Work Section */}
      <section id="work" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E6E2DA]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B58C72]">
              {work.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#171717] [text-wrap:balance]">
              {work.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5B57]">{work.subheading}</p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] rounded-full self-start lg:self-auto"
          >
            {work.filters.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(filter.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-[#FAF9F6]'
                      : 'text-[#5C5B57] hover:text-[#171717]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72] rounded-2xl cursor-pointer"
              >
                <div className="overflow-hidden rounded-[22px] bg-[#E8E2D7] aspect-[4/3] w-full">
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    fallbackTitle={`${project.client} — ${project.title}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between gap-4 text-xs sm:text-[13px] text-[#6B6760]">
                    <span>
                      {project.client} · {project.categoryLabel} · {project.year}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#171717] group-hover:text-[#B58C72] transition-colors shrink-0">
                      <span>{work.viewCaseStudy}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#171717] group-hover:text-[#B58C72] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm font-medium text-[#B58C72] tabular-nums">
                    {project.outcome}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Case Study Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171717]/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#FAF9F6] text-[#171717] rounded-[28px] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#E6E2DA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#FAF9F6]/95 backdrop-blur border-b border-[#E6E2DA]">
              <div className="text-xs sm:text-sm font-medium text-[#6B6760]">
                {selectedProject.client} · {selectedProject.categoryLabel} · {selectedProject.year}
              </div>
              <button
                type="button"
                aria-label={work.closeLabel}
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 rounded-full border border-[#E6E2DA] bg-white hover:bg-[#EFECE5] flex items-center justify-center text-[#171717] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#E8E2D7]">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  fallbackTitle={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#B58C72] tabular-nums">
                  {selectedProject.outcome}
                </p>
                <h3 id="case-study-title" className="font-display font-bold text-2xl sm:text-3xl text-[#171717]">
                  {selectedProject.title}
                </h3>
                <p className="text-base text-[#4C4B47] leading-relaxed">{selectedProject.summary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E6E2DA]">
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78746C]">
                    {work.challengeLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4C4B47]">{selectedProject.challenge}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78746C]">
                    {work.solutionLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4C4B47]">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78746C] mb-1">
                    {work.deliverablesLabel}
                  </p>
                  <p className="text-sm text-[#171717]">
                    {selectedProject.deliverables.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const label = selectedProject.categoryLabel.split(' · ')[0];
                    setSelectedProject(null);
                    onStartSimilar(label);
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-sm font-medium px-5 py-3 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{work.startSimilarCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Client Reviews Section */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E6E2DA]">
        <div className="max-w-2xl space-y-4 mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B58C72]">
            {reviews.kicker}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#171717] [text-wrap:balance]">
            {reviews.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5B57]">{reviews.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.items.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-[22px] border border-[#E6E2DA] p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#B58C72] text-[#B58C72]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#6B6760] tabular-nums">
                    {review.metric}
                  </span>
                </div>

                <blockquote className="text-base sm:text-[17px] leading-[1.65] text-[#171717]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#E6E2DA]/80 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-sm text-[#171717]">{review.author}</p>
                  <p className="text-xs text-[#6B6760]">
                    {review.role} · {review.company}
                  </p>
                </div>
                <span className="font-display font-bold text-xs tracking-[0.2em] text-[#8E8980]">
                  {review.company}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
