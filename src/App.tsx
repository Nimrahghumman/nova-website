import { useCallback, useEffect, useState } from 'react';
import { AboutAndServices } from './components/AboutAndServices';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { TopBar } from './components/TopBar';
import { TrustedAndStats } from './components/TrustedAndStats';
import { WorkAndReviews } from './components/WorkAndReviews';
import { CONTENT, type Language } from './data/content';

const LANG_STORAGE_KEY = 'nova_lang';
const FILTER_STORAGE_KEY = 'nova_work_filter';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'pl' ? 'pl' : 'en';
    } catch {
      return 'en';
    }
  });

  const [workFilter, setWorkFilter] = useState<'all' | 'web' | 'branding' | 'strategy'>(() => {
    try {
      const saved = localStorage.getItem(FILTER_STORAGE_KEY);
      if (saved === 'web' || saved === 'branding' || saved === 'strategy') {
        return saved;
      }
      return 'all';
    } catch {
      return 'all';
    }
  });

  const [preselectedProjectType, setPreselectedProjectType] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(FILTER_STORAGE_KEY, workFilter);
    } catch {
      // Ignore storage error
    }
  }, [workFilter]);

  const scrollToContact = useCallback((projectType?: string) => {
    if (projectType) {
      setPreselectedProjectType(projectType);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTeam = useCallback(() => {
    const teamEl = document.getElementById('team');
    if (teamEl) {
      teamEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const clearPreselect = useCallback(() => {
    setPreselectedProjectType(null);
  }, []);

  const localized = CONTENT[lang];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717]">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        content={localized}
        onStartProject={scrollToContact}
      />

      <main>
        <HeroSection
          content={localized.hero}
          onStartProject={() => scrollToContact()}
          onMeetTeam={scrollToTeam}
        />

        <TrustedAndStats trusted={localized.trusted} stats={localized.stats} />

        <AboutAndServices
          about={localized.about}
          services={localized.services}
          onInquireService={(serviceTitle) => scrollToContact(serviceTitle)}
        />

        <WorkAndReviews
          work={localized.work}
          reviews={localized.reviews}
          activeFilter={workFilter}
          onFilterChange={setWorkFilter}
          onStartSimilar={(projectType) => scrollToContact(projectType)}
        />

        <ContactAndFooter
          lang={lang}
          onChangeLang={setLang}
          content={localized}
          preselectedProjectType={preselectedProjectType}
          onClearPreselect={clearPreselect}
        />
      </main>
    </div>
  );
}
