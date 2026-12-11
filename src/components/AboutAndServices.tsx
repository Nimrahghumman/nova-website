import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutAndServicesProps {
  about: LocalizedContent['about'];
  services: LocalizedContent['services'];
  onInquireService: (serviceTitle: string) => void;
}

export function AboutAndServices({ about, services, onInquireService }: AboutAndServicesProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(services.items[0]?.id ?? 'web-design');

  return (
    <>
      {/* About Us Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E6E2DA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B58C72]">
              {about.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#171717] [text-wrap:balance]">
              {about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#4C4B47]">
            <p className="text-[#171717] font-medium">{about.lead}</p>
            <p>{about.story}</p>
          </div>
        </div>

        {/* Studio Photography */}
        <div className="mt-12 sm:mt-14 overflow-hidden rounded-[24px] bg-[#E8E2D7] aspect-[16/9] max-h-[520px] w-full group">
          <SafeImage
            src="/src/assets/images/about_studio_team_1797003257451.jpg"
            alt={about.studioAlt}
            fallbackTitle="NOVA Studio"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>

        {/* 3 Studio Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#E6E2DA]">
          {about.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-2.5">
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#B58C72] tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="font-display font-semibold text-lg text-[#171717]">{pillar.title}</h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C5B57]">{pillar.text}</p>
            </div>
          ))}
        </div>

        {/* Meet the Team */}
        <div id="team" className="mt-16 sm:mt-20 pt-14 border-t border-[#E6E2DA]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#171717]">
                {about.teamHeading}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#5C5B57]">{about.teamSubheading}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {about.team.map((member) => (
              <article
                key={member.id}
                className="bg-white rounded-2xl border border-[#E6E2DA] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#171717] text-[#FAF9F6] font-display font-semibold text-base tracking-wider flex items-center justify-center shrink-0"
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-lg text-[#171717]">
                        {member.name}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#6B6760] mt-0.5">
                        {member.role} · {member.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5C5B57]">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E6E2DA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B58C72]">
              {services.kicker}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#171717] [text-wrap:balance]">
              {services.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed">
              {services.subheading}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E6E2DA] border-t border-b border-[#E6E2DA]">
            {services.items.map((service) => {
              const isOpen = activeServiceId === service.id;
              return (
                <div key={service.id} className="py-6 sm:py-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveServiceId(isOpen ? '' : service.id)}
                    className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72] rounded-lg"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-display text-sm font-semibold text-[#B58C72] tabular-nums shrink-0">
                        {service.number}.
                      </span>
                      <div>
                        <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#171717] group-hover:text-[#B58C72] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-[#5C5B57] leading-relaxed max-w-xl">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6B6760] shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#171717]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-5 pl-9 sm:pl-11 pr-2 space-y-5">
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3936]">
                        {service.details}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white rounded-2xl border border-[#E6E2DA] p-5">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78746C] mb-2.5">
                            {services.deliverablesLabel}
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#171717]">
                            {service.deliverables.map((item) => (
                              <li key={item} className="flex items-baseline gap-2">
                                <span className="text-[#B58C72]" aria-hidden="true">
                                  —
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col justify-between gap-4">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78746C] mb-1.5">
                              {services.timelineLabel}
                            </p>
                            <p className="font-display font-semibold text-lg text-[#171717] tabular-nums">
                              {service.timeline}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onInquireService(service.title)}
                            className="inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors self-start whitespace-nowrap cursor-pointer"
                          >
                            <span>{services.inquireCta}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
