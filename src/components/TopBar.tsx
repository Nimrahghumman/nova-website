import { useState } from 'react';
import { ArrowUpRight, Check, Download, Menu, X } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/content';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: LocalizedContent;
  onStartProject: (preselectedType?: string) => void;
}

export function TopBar({ lang, onChangeLang, content, onStartProject }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handleDownloadTemplate = () => {
    const spec = {
      template: 'NOVA Creative Agency Portfolio',
      designer: 'WebScale',
      palette: {
        canvas: '#FAF9F6',
        ink: '#171717',
        accent: '#B58C72',
      },
      typography: {
        display: 'Plus Jakarta Sans',
        body: 'DM Sans',
      },
      sections: ['Hero', 'Trusted By', 'Statistics', 'About & Team', 'Services', 'Selected Work', 'Reviews', 'Contact'],
    };
    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nova-template-spec.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadNotice(true);
    window.setTimeout(() => setDownloadNotice(false), 3500);
  };

  const handleCustomizeClick = () => {
    const customOption = content.contact.form.projectTypes[content.contact.form.projectTypes.length - 1];
    onStartProject(customOption);
  };

  const navItems = [
    { href: '#about', label: content.nav.about },
    { href: '#services', label: content.nav.services },
    { href: '#work', label: content.nav.work },
    { href: '#reviews', label: content.nav.reviews },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#171717] text-[#FAF9F6] text-xs sm:text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-neutral-300 font-normal">
            {content.announcement.text}
          </p>
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72] rounded"
            >
              {downloadNotice ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#B58C72]" />
                  <span className="text-[#B58C72] font-medium">
                    {lang === 'pl' ? 'Pobrano' : 'Downloaded'}
                  </span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{content.announcement.downloadLabel}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleCustomizeClick}
              className="inline-flex items-center gap-1.5 bg-[#B58C72] hover:bg-[#A57B61] text-[#171717] font-medium px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{content.announcement.customizeLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#E6E2DA]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Wordmark */}
          <a
            href="#top"
            className="font-display font-bold text-lg sm:text-xl uppercase tracking-[0.22em] text-[#171717] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72] rounded"
          >
            NOVA
          </a>

          {/* Zone 2: Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#5C5B57]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 hover:text-[#171717] transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-[#B58C72] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher & Primary CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center text-xs font-semibold tracking-wider text-[#5C5B57] border border-[#E6E2DA] rounded-full px-1.5 py-1 bg-white/70"
            >
              <button
                type="button"
                onClick={() => onChangeLang('pl')}
                aria-pressed={lang === 'pl'}
                className={`px-2 py-0.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'pl'
                    ? 'bg-[#171717] text-[#FAF9F6]'
                    : 'text-[#5C5B57] hover:text-[#171717]'
                }`}
              >
                PL
              </button>
              <span className="text-[#D4CFC5] px-0.5" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-0.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#171717] text-[#FAF9F6]'
                    : 'text-[#5C5B57] hover:text-[#171717]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartProject()}
              className="hidden sm:inline-flex items-center justify-center bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72]"
            >
              {content.nav.cta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6E2DA] bg-white text-[#171717] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E6E2DA] bg-[#FAF9F6] px-5 py-5 space-y-3">
            <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="py-2.5 px-2 text-base font-medium text-[#171717] border-b border-[#E6E2DA]/60 last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartProject();
              }}
              className="w-full bg-[#171717] text-[#FAF9F6] text-sm font-medium px-5 py-3 rounded-full mt-2 cursor-pointer"
            >
              {content.nav.cta}
            </button>
          </div>
        )}
      </header>
    </>
  );
}
