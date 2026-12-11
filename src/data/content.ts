export type Language = 'en' | 'pl';

export interface ProjectItem {
  id: string;
  client: string;
  title: string;
  categoryKey: 'web' | 'branding' | 'strategy';
  categoryLabel: string;
  year: string;
  outcome: string;
  image: string;
  alt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  deliverables: string[];
  timeline: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  location: string;
  bio: string;
}

export interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

export interface LocalizedContent {
  announcement: {
    text: string;
    downloadLabel: string;
    downloadedToast: string;
    customizeLabel: string;
  };
  nav: {
    about: string;
    services: string;
    work: string;
    reviews: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headingLine1: string;
    headingAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  trusted: {
    label: string;
    brands: string[];
  };
  stats: StatItem[];
  about: {
    kicker: string;
    heading: string;
    lead: string;
    story: string;
    studioAlt: string;
    pillars: { title: string; text: string }[];
    teamHeading: string;
    teamSubheading: string;
    team: TeamMember[];
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    inquireCta: string;
    deliverablesLabel: string;
    timelineLabel: string;
    items: ServiceItem[];
  };
  work: {
    kicker: string;
    heading: string;
    subheading: string;
    filters: { key: 'all' | 'web' | 'branding' | 'strategy'; label: string }[];
    viewCaseStudy: string;
    challengeLabel: string;
    solutionLabel: string;
    deliverablesLabel: string;
    startSimilarCta: string;
    closeLabel: string;
    items: ProjectItem[];
  };
  reviews: {
    kicker: string;
    heading: string;
    subheading: string;
    items: ReviewItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    studioLabel: string;
    studioAddress: string;
    emailLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    savedHistoryTitle: string;
    clearHistory: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      projectTypeLabel: string;
      projectTypes: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitCta: string;
      draftSavedHint: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errors: {
        name: string;
        email: string;
        message: string;
      };
    };
  };
  footer: {
    tagline: string;
    credit: string;
    rights: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    announcement: {
      text: 'This template was designed and built by WebScale.',
      downloadLabel: 'Download template',
      downloadedToast: 'Template specification (nova-template-spec.json) downloaded.',
      customizeLabel: 'Request customization',
    },
    nav: {
      about: 'About us',
      services: 'Services',
      work: 'Selected work',
      reviews: 'Reviews',
      cta: 'Start a project',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'STRATEGY / DESIGN / TECHNOLOGY',
      headingLine1: 'New possibilities for ',
      headingAccent: 'ambitious brands',
      description:
        'We create modern websites that strengthen your image, attract clients and turn your business goals into real growth.',
      primaryCta: 'Start a project',
      secondaryCta: 'Meet the team',
      imageAlt: 'Creative director working with a laptop in a sunlit architectural studio',
    },
    trusted: {
      label: 'Trusted by',
      brands: ['MODO', 'LUMI', 'KOVO', 'NOMA', 'ASPEKT'],
    },
    stats: [
      { target: 2000, suffix: '+', label: 'Projects Completed' },
      { target: 10, suffix: '+', label: 'Years of Experience' },
      { target: 800, suffix: '+', label: 'Happy Clients' },
      { target: 150, suffix: 'M+', label: 'Revenue Generated' },
    ],
    about: {
      kicker: 'ABOUT US',
      heading: 'A multidisciplinary studio built for clarity and momentum.',
      lead: 'Founded ten years ago between Warsaw and London, NOVA brings brand strategists, visual designers, and frontend engineers into a single senior team.',
      story:
        'We work closely with founders and marketing leaders who outgrew generic templates. Every engagement starts with business positioning, moves into tactile visual craft, and ships as fast, measurable web architecture.',
      studioAlt: 'NOVA studio designers collaborating around a natural oak table',
      pillars: [
        {
          title: 'Senior-led execution',
          text: 'Every project is designed and built directly by senior partners without handoffs to junior layers.',
        },
        {
          title: 'Commercial precision',
          text: 'Typography, pace, and user flows are structured around qualified inbound conversion and brand trust.',
        },
        {
          title: 'Enduring craft',
          text: 'Clean, maintainable codebases and timeless visual systems built to evolve gracefully over years.',
        },
      ],
      teamHeading: 'Meet the leadership',
      teamSubheading: 'Small by design, structured for deep focus across every launch.',
      team: [
        {
          id: 't1',
          initials: 'MK',
          name: 'Mateusz Kowalski',
          role: 'Creative Director · Strategy',
          location: 'Warsaw',
          bio: 'Twelve years shaping editorial identities and digital flagships for European architecture, luxury, and SaaS leaders.',
        },
        {
          id: 't2',
          initials: 'EN',
          name: 'Elena Nowak',
          role: 'Head of UI/UX & Systems',
          location: 'London',
          bio: 'Specializes in tactile design systems, conversion choreography, and accessible high-craft web interfaces.',
        },
        {
          id: 't3',
          initials: 'JL',
          name: 'Julian Lindholm',
          role: 'Technical Partner · Engineering',
          location: 'Warsaw',
          bio: 'Leads frontend performance, modern React/Next.js architecture, and smooth motion engineering.',
        },
      ],
    },
    services: {
      kicker: 'SERVICES',
      heading: 'Capabilities tailored for modern growth.',
      subheading:
        'Select any discipline to explore deliverables and typical launch timelines.',
      inquireCta: 'Inquire about this service',
      deliverablesLabel: 'Core deliverables',
      timelineLabel: 'Typical timeline',
      items: [
        {
          number: '01',
          id: 'web-design',
          title: 'Web Design',
          shortDesc: 'Editorial visual direction, art direction, and conversion-focused page architecture.',
          details:
            'We craft distinctive digital flagships rooted in bespoke typography, refined spatial rhythm, and persuasive storytelling tailored to your ideal buyer.',
          deliverables: [
            'Visual concept & mood direction',
            'Responsive desktop & mobile layouts',
            'Interactive motion prototypes',
            'Custom photography art direction',
          ],
          timeline: '3–5 weeks',
        },
        {
          number: '02',
          id: 'web-development',
          title: 'Web Development',
          shortDesc: 'Fast, resilient frontend engineering with clean SEO structure and CMS integration.',
          details:
            'Production-grade websites engineered with modern React and Next.js stacks, scoring consistently above 95 on Core Web Vitals with accessible semantic markup.',
          deliverables: [
            'Custom React / Next.js build',
            'Technical SEO & Schema.org markup',
            'Headless CMS & localization setup',
            'Performance & accessibility QA',
          ],
          timeline: '4–6 weeks',
        },
        {
          number: '03',
          id: 'ui-ux-design',
          title: 'UI/UX Design',
          shortDesc: 'Intuitive user journeys, product interfaces, and scalable component libraries.',
          details:
            'From complex B2B onboarding to consumer web applications, we turn dense workflows into calm, self-evident product experiences.',
          deliverables: [
            'User journey mapping & wireframes',
            'Tokenized Figma design system',
            'Interactive usability prototypes',
            'Developer-ready component specs',
          ],
          timeline: '4–8 weeks',
        },
        {
          number: '04',
          id: 'branding',
          title: 'Branding',
          shortDesc: 'Cohesive verbal and visual identities designed to command category authority.',
          details:
            'We distill what makes your company distinct into a recognizable identity system—spanning wordmarks, color discipline, typography, and brand guidelines.',
          deliverables: [
            'Brand positioning & tone of voice',
            'Logo suite & visual grid system',
            'Color, type & imagery guidelines',
            'Launch collateral & pitch decks',
          ],
          timeline: '4–6 weeks',
        },
        {
          number: '05',
          id: 'digital-strategy',
          title: 'Digital Strategy',
          shortDesc: 'Positioning audits, funnel clarity, and measurable growth roadmaps.',
          details:
            'Before a pixel is placed, we audit your market, sharpen your value proposition, and map clear acquisition and conversion hypotheses.',
          deliverables: [
            'Competitor & positioning audit',
            'Messaging & ICP alignment',
            'Conversion funnel architecture',
            '90-day launch & analytics roadmap',
          ],
          timeline: '2–3 weeks',
        },
      ],
    },
    work: {
      kicker: 'SELECTED WORK',
      heading: 'Built for brands that lead their category.',
      subheading:
        'A curated look at recent web, brand, and digital flagship launches.',
      filters: [
        { key: 'all', label: 'All Projects' },
        { key: 'web', label: 'Web & Digital' },
        { key: 'branding', label: 'Branding' },
        { key: 'strategy', label: 'Strategy' },
      ],
      viewCaseStudy: 'View case study',
      challengeLabel: 'The challenge',
      solutionLabel: 'Our approach',
      deliverablesLabel: 'Deliverables',
      startSimilarCta: 'Start a similar project',
      closeLabel: 'Close case study',
      items: [
        {
          id: 'modo',
          client: 'MODO',
          title: 'Architectural Interior Flagship & Studio Archive',
          categoryKey: 'web',
          categoryLabel: 'Web Design · Web Development',
          year: '2026',
          outcome: '+140% Qualified Studio Inquiries',
          image: '/src/assets/images/work_modo_architecture_1797003257765.jpg',
          alt: 'MODO architectural interior design flagship shown on studio monitor',
          summary:
            'A tactile, gallery-grade portfolio platform for an international residential and hospitality architecture practice.',
          challenge:
            'MODO needed to transition from word-of-mouth referrals to attracting high-budget commercial commissions without feeling overly corporate.',
          solution:
            'We engineered a calm, material-first digital archive pairing full-bleed architectural photography with instant project filtering and streamlined consultation booking.',
          deliverables: ['Digital Strategy', 'Art Direction', 'Next.js Platform', 'CMS Archive'],
        },
        {
          id: 'lumi',
          client: 'LUMI',
          title: 'Botanical Skincare Brand Identity & D2C Storefront',
          categoryKey: 'branding',
          categoryLabel: 'Branding · UI/UX Design',
          year: '2026',
          outcome: '3.4x Direct Online Conversion',
          image: '/src/assets/images/work_lumi_skincare_1797003257109.jpg',
          alt: 'LUMI amber glass skincare bottles on carved travertine stone',
          summary:
            'Complete rebrand and editorial e-commerce flagship for a cold-pressed botanical formulation house.',
          challenge:
            'Fragmented packaging and a slow legacy storefront made LUMI look indistinguishable from mass-market skincare.',
          solution:
            'We unified typography, apothecary packaging language, and a 2-step regimen builder inside a warm travertine-inspired shopping experience.',
          deliverables: ['Brand Identity', 'Packaging System', 'E-Commerce UX', 'Art Direction'],
        },
        {
          id: 'kovo',
          client: 'KOVO',
          title: 'Smart Building Hardware & Control OS Experience',
          categoryKey: 'strategy',
          categoryLabel: 'Digital Strategy · UI/UX Design',
          year: '2025',
          outcome: '$4.2M Enterprise Pipeline in Q1',
          image: '/src/assets/images/work_kovo_fintech_1797003257327.jpg',
          alt: 'KOVO matte black smart hardware hub and interface display on oak surface',
          summary:
            'Product positioning, interactive hardware launch site, and companion touchscreen interface for commercial spaces.',
          challenge:
            'Architects and facility buyers struggled to grasp KOVO’s technical edge over entrenched legacy automation vendors.',
          solution:
            'We distilled complex telemetry into an effortless interactive spec showcase and unified hardware-to-web interface language.',
          deliverables: ['Product Positioning', 'Touchscreen UI', 'Launch Website', 'Spec Configurator'],
        },
        {
          id: 'aspekt',
          client: 'ASPEKT',
          title: 'Tailored Outerwear Lookbook & Global Launch',
          categoryKey: 'web',
          categoryLabel: 'Web Design · Branding',
          year: '2025',
          outcome: '98% Sell-Through in 6 Weeks',
          image: '/src/assets/images/work_aspekt_editorial_1797003258370.jpg',
          alt: 'ASPEKT minimalist beige wool coat editorial fashion lookbook',
          summary:
            'Editorial seasonal lookbook and international direct-to-consumer flagship for a contemporary tailoring house.',
          challenge:
            'ASPEKT wanted to capture atelier craftsmanship online while keeping mobile checkout frictionless across 14 European markets.',
          solution:
            'We designed an unhurried editorial scroll cadence paired with instant size guidance and localized checkout flows.',
          deliverables: ['Editorial Web Design', 'Lookbook Art Direction', 'Localized Storefront'],
        },
      ],
    },
    reviews: {
      kicker: 'REVIEWS',
      heading: 'Trusted by founders and creative leaders.',
      subheading: 'What our partners say after shipping together.',
      items: [
        {
          id: 'r1',
          quote:
            'NOVA translated ten years of architectural work into a digital presence that immediately elevated the caliber of inquiries landing in our inbox.',
          author: 'Klara Lindqvist',
          role: 'Managing Partner',
          company: 'MODO',
          metric: '+140% inbound leads in 6 months',
          rating: 5,
        },
        {
          id: 'r2',
          quote:
            'From brand strategy to checkout details, their restraint and eye for proportion tripled our online conversion within two months of launch.',
          author: 'Tomasz Zielinski',
          role: 'Co-Founder & CEO',
          company: 'LUMI',
          metric: '3.4x storefront conversion',
          rating: 5,
        },
        {
          id: 'r3',
          quote:
            'Rarely do you find a team equally fluent in strategic positioning and pixel-level frontend engineering. Every deadline was met cleanly.',
          author: 'Henrik Vestergaard',
          role: 'VP of Product',
          company: 'KOVO',
          metric: '$4.2M Q1 enterprise pipeline',
          rating: 5,
        },
        {
          id: 'r4',
          quote:
            'Working with NOVA felt like adding three senior partners to our company. The clarity of our new website transformed our enterprise sales cycle.',
          author: 'Marta Kamińska',
          role: 'Head of Brand',
          company: 'NOMA',
          metric: '42% shorter sales cycle',
          rating: 5,
        },
      ],
    },
    contact: {
      kicker: 'START A PROJECT',
      heading: 'Let’s build something enduring together.',
      subheading:
        'Tell us about your goals, timeline, and scope. We reply within one business day with clear next steps.',
      studioLabel: 'Studios',
      studioAddress: 'Mokotowska 49, Warsaw · Shoreditch High St, London',
      emailLabel: 'Direct email',
      phoneLabel: 'Phone',
      hoursLabel: 'Availability',
      hoursValue: 'Mon–Fri · 09:00–18:00 CET (Booking Q1/Q2)',
      savedHistoryTitle: 'Your recent inquiries',
      clearHistory: 'Clear history',
      form: {
        nameLabel: 'Your name',
        namePlaceholder: 'Alex Kowalski',
        emailLabel: 'Work email',
        emailPlaceholder: 'alex@company.com',
        projectTypeLabel: 'Project type',
        projectTypes: [
          'Web Design',
          'Web Development',
          'UI/UX Design',
          'Branding',
          'Digital Strategy',
          'Template Customization',
        ],
        messageLabel: 'Project brief',
        messagePlaceholder: 'Share your goals, timeline, and what success looks like...',
        submitCta: 'Send inquiry',
        draftSavedHint: 'Draft saved locally in your browser.',
        successTitle: 'Inquiry received',
        successBody: 'Thank you for reaching out. Our senior team will review your brief and respond within 24 hours.',
        sendAnother: 'Send another inquiry',
        errors: {
          name: 'Please enter your name (at least 2 characters).',
          email: 'Please enter a valid email address.',
          message: 'Please tell us a little about your project (at least 10 characters).',
        },
      },
    },
    footer: {
      tagline: 'Strategy, design, and engineering for ambitious brands.',
      credit: 'Designed with the WebScale NOVA system.',
      rights: 'All rights reserved.',
    },
  },
  pl: {
    announcement: {
      text: 'Ten szablon został zaprojektowany i zbudowany przez WebScale.',
      downloadLabel: 'Pobierz szablon',
      downloadedToast: 'Specyfikacja szablonu (nova-template-spec.json) została pobrana.',
      customizeLabel: 'Zamów personalizację',
    },
    nav: {
      about: 'O nas',
      services: 'Usługi',
      work: 'Wybrane projekty',
      reviews: 'Opinie',
      cta: 'Rozpocznij projekt',
      openMenu: 'Otwórz menu nawigacji',
      closeMenu: 'Zamknij menu nawigacji',
    },
    hero: {
      kicker: 'STRATEGIA / DESIGN / TECHNOLOGIA',
      headingLine1: 'Nowe możliwości dla ',
      headingAccent: 'ambitnych marek',
      description:
        'Tworzymy nowoczesne strony internetowe, które wzmacniają wizerunek, przyciągają klientów i zamieniają cele biznesowe w realny wzrost.',
      primaryCta: 'Rozpocznij projekt',
      secondaryCta: 'Poznaj zespół',
      imageAlt: 'Dyrektor kreatywny pracujący na laptopie w słonecznym studiu architektonicznym',
    },
    trusted: {
      label: 'Zaufali nam',
      brands: ['MODO', 'LUMI', 'KOVO', 'NOMA', 'ASPEKT'],
    },
    stats: [
      { target: 2000, suffix: '+', label: 'Zrealizowanych projektów' },
      { target: 10, suffix: '+', label: 'Lat doświadczenia' },
      { target: 800, suffix: '+', label: 'Zadowolonych klientów' },
      { target: 150, suffix: 'M+', label: 'Wygenerowanego przychodu' },
    ],
    about: {
      kicker: 'O NAS',
      heading: 'Multidyscyplinarne studio stworzone dla klarowności i wzrostu.',
      lead: 'Założone dziesięć lat temu między Warszawą a Londynem studio NOVA łączy strategów marki, projektantów oraz inżynierów frontendu w jeden doświadczony zespół.',
      story:
        'Współpracujemy blisko z założycielami firm i dyrektorami marketingu, którzy wyrośli z gotowych szablonów. Każdy projekt zaczynamy od pozycjonowania biznesowego, łącząc dopracowany detal wizualny z szybką, skalowalną architekturą.',
      studioAlt: 'Zespół projektantów NOVA współpracujący przy dębowym stole w studiu',
      pillars: [
        {
          title: 'Zespół seniorski',
          text: 'Każdy projekt prowadzą i realizują bezpośrednio doświadczeni partnerzy, bez przekazywania prac juniorom.',
        },
        {
          title: 'Precyzja biznesowa',
          text: 'Typografia, rytm treści i ścieżki użytkownika są projektowane pod konwersję i zaufanie do marki.',
        },
        {
          title: 'Trwałe rzemiosło',
          text: 'Czysty kod oraz ponadczasowe systemy identyfikacji, które rozwijają się wraz z firmą przez lata.',
        },
      ],
      teamHeading: 'Poznaj liderów',
      teamSubheading: 'Świadomie kameralny zespół zapewniający pełne skupienie przy każdej premierze.',
      team: [
        {
          id: 't1',
          initials: 'MK',
          name: 'Mateusz Kowalski',
          role: 'Dyrektor Kreatywny · Strategia',
          location: 'Warszawa',
          bio: 'Dwanaście lat doświadczenia w budowaniu identyfikacji i flagowych stron dla marek z sektora architektury, premium i SaaS.',
        },
        {
          id: 't2',
          initials: 'EN',
          name: 'Elena Nowak',
          role: 'Head of UI/UX & Systems',
          location: 'Londyn',
          bio: 'Specjalizuje się w systemach projektowych, architekturze konwersji oraz dostępnych interfejsach najwyższej próby.',
        },
        {
          id: 't3',
          initials: 'JL',
          name: 'Julian Lindholm',
          role: 'Partner Techniczny · Engineering',
          location: 'Warszawa',
          bio: 'Odpowiada za wydajność frontendu, architekturę React/Next.js oraz płynne mikrointerakcje.',
        },
      ],
    },
    services: {
      kicker: 'USŁUGI',
      heading: 'Kompetencje zaprojektowane pod realny rozwój.',
      subheading: 'Wybierz obszar, aby poznać zakres prac oraz standardowy czas realizacji.',
      inquireCta: 'Zapytaj o tę usługę',
      deliverablesLabel: 'Kluczowe elementy',
      timelineLabel: 'Szacowany czas',
      items: [
        {
          number: '01',
          id: 'web-design',
          title: 'Web Design',
          shortDesc: 'Edytorialna kreacja wizualna, art direction i architektura stron nastawiona na konwersję.',
          details:
            'Projektujemy wyróżniające się serwisy flagowe oparte na autorskiej typografii, przestrzeni i przekonującej narracji dopasowanej do odbiorcy.',
          deliverables: [
            'Koncepcja wizualna i kierunek artystyczny',
            'Responsywne makiety desktop i mobile',
            'Interaktywne prototypy ruchu',
            'Art direction sesji zdjęciowych',
          ],
          timeline: '3–5 tygodni',
        },
        {
          number: '02',
          id: 'web-development',
          title: 'Web Development',
          shortDesc: 'Szybkie, niezawodne wdrożenia frontendowe z technicznym SEO i integracją CMS.',
          details:
            'Kodujemy nowoczesne serwisy w oparciu o React i Next.js, osiągając wyniki powyżej 95 punktów w Core Web Vitals oraz pełną dostępność.',
          deliverables: [
            'Dedykowane wdrożenie React / Next.js',
            'Techniczne SEO i dane Schema.org',
            'Konfiguracja Headless CMS i wersji językowych',
            'Audyt wydajności i dostępności',
          ],
          timeline: '4–6 tygodni',
        },
        {
          number: '03',
          id: 'ui-ux-design',
          title: 'UI/UX Design',
          shortDesc: 'Intuicyjne ścieżki użytkownika, interfejsy produktowe i skalowalne design systemy.',
          details:
            'Zamieniamy złożone procesy B2B i produkty cyfrowe w przejrzyste, intuicyjne doświadczenia użytkownika.',
          deliverables: [
            'Mapowanie ścieżek i makiety UX',
            'System projektowy w Figmie',
            'Prototypy do testów użyteczności',
            'Specyfikacja komponentów dla deweloperów',
          ],
          timeline: '4–8 tygodni',
        },
        {
          number: '04',
          id: 'branding',
          title: 'Branding',
          shortDesc: 'Spójne identyfikacje wizualne i werbalne budujące pozycję lidera w kategorii.',
          details:
            'Przekładamy unikalną wartość firmy na wyrazisty system marki — od znaku i typografii po spójne zasady komunikacji.',
          deliverables: [
            'Pozycjonowanie i ton komunikacji',
            'Logo i system siatek wizualnych',
            'Księga znaku, kolorystyka i typografia',
            'Materiały wdrożeniowe i prezentacje',
          ],
          timeline: '4–6 tygodni',
        },
        {
          number: '05',
          id: 'digital-strategy',
          title: 'Strategia Cyfrowa',
          shortDesc: 'Audyty pozycjonowania, klarowność lejka oraz mierzalne plany wzrostu.',
          details:
            'Zanim powstanie pierwszy projekt ekranu, analizujemy rynek, ostrzymy propozycję wartości i planujemy mierzalne hipotezy konwersji.',
          deliverables: [
            'Audyt konkurencji i pozycjonowania',
            'Dopasowanie komunikatów pod ICP',
            'Architektura lejka sprzedażowego',
            'Plan wdrożenia i analityki na 90 dni',
          ],
          timeline: '2–3 tygodnie',
        },
      ],
    },
    work: {
      kicker: 'WYBRANE PROJEKTY',
      heading: 'Stworzone dla marek nadających ton swojej branży.',
      subheading: 'Przegląd ostatnich wdrożeń webowych, brandingowych oraz strategii cyfrowych.',
      filters: [
        { key: 'all', label: 'Wszystkie' },
        { key: 'web', label: 'Web & Digital' },
        { key: 'branding', label: 'Branding' },
        { key: 'strategy', label: 'Strategia' },
      ],
      viewCaseStudy: 'Zobacz case study',
      challengeLabel: 'Wyzwanie',
      solutionLabel: 'Nasze rozwiązanie',
      deliverablesLabel: 'Zakres prac',
      startSimilarCta: 'Zleć podobny projekt',
      closeLabel: 'Zamknij okno',
      items: [
        {
          id: 'modo',
          client: 'MODO',
          title: 'Flagowa platforma pracowni architektury wnętrz',
          categoryKey: 'web',
          categoryLabel: 'Web Design · Web Development',
          year: '2026',
          outcome: '+140% jakościowych zapytań',
          image: '/src/assets/images/work_modo_architecture_1797003257765.jpg',
          alt: 'Projekt platformy architektonicznej MODO wyświetlony na monitorze studyjnym',
          summary:
            'Minimalistyczne portfolio dla międzynarodowej pracowni projektującej wnętrza prywatne i komercyjne.',
          challenge:
            'Pracownia MODO chciała przejść od poleceń do pozyskiwania dużych zleceń komercyjnych bez utraty autorskiego charakteru.',
          solution:
            'Zaprojektowaliśmy spokojne, oparte na materiałach archiwum projektów z błyskawicznym filtrowaniem oraz formularzem konsultacji.',
          deliverables: ['Strategia Cyfrowa', 'Art Direction', 'Platforma Next.js', 'Archiwum CMS'],
        },
        {
          id: 'lumi',
          client: 'LUMI',
          title: 'Identyfikacja marki pielęgnacyjnej oraz sklep D2C',
          categoryKey: 'branding',
          categoryLabel: 'Branding · UI/UX Design',
          year: '2026',
          outcome: '3,4x wyższa konwersja online',
          image: '/src/assets/images/work_lumi_skincare_1797003257109.jpg',
          alt: 'Buteleczki serum botanicznego LUMI na trawertynie',
          summary:
            'Kompleksowy rebranding oraz edytorialny sklep internetowy dla marki kosmetyków botanicznych.',
          challenge:
            'Rozproszona identyfikacja i wolna platforma sklepowa sprawiały, że LUMI nie wyróżniało się na tle marek masowych.',
          solution:
            'Ujednoliciliśmy typografię, estetykę opakowań oraz intuicyjny konfigurator rutyny pielęgnacyjnej w ciepłym, mineralnym klimacie.',
          deliverables: ['Identyfikacja marki', 'System opakowań', 'UX E-commerce', 'Art Direction'],
        },
        {
          id: 'kovo',
          client: 'KOVO',
          title: 'Hardware inteligentnych budynków i interfejs OS',
          categoryKey: 'strategy',
          categoryLabel: 'Strategia Cyfrowa · UI/UX Design',
          year: '2025',
          outcome: '$4.2M pipeline w Q1',
          image: '/src/assets/images/work_kovo_fintech_1797003257327.jpg',
          alt: 'Czarne urządzenie KOVO z minimalistycznym ekranem sterowania na dębowym blacie',
          summary:
            'Pozycjonowanie produktu, strona premierowa oraz interfejs dotykowy systemu automatyki biurowej.',
          challenge:
            'Architekci i zarządcy obiektów mieli trudność z szybkim porównaniem przewag KOVO nad starszymi rozwiązaniami.',
          solution:
            'Przełożyliśmy dane techniczne na przejrzysty konfigurator specyfikacji oraz spójny język wizualny od sprzętu po www.',
          deliverables: ['Pozycjonowanie', 'Interfejs dotykowy UI', 'Strona produktowa', 'Konfigurator'],
        },
        {
          id: 'aspekt',
          client: 'ASPEKT',
          title: 'Kolekcja okryć wierzchnich i globalna premiera',
          categoryKey: 'web',
          categoryLabel: 'Web Design · Branding',
          year: '2025',
          outcome: '98% wyprzedanej kolekcji w 6 tyg.',
          image: '/src/assets/images/work_aspekt_editorial_1797003258370.jpg',
          alt: 'Edytorialna kampania płaszcza wełnianego ASPEKT na jasnej ścianie',
          summary:
            'Edytorialny lookbook sezonowy i międzynarodowy sklep D2C dla współczesnego domu krawieckiego.',
          challenge:
            'ASPEKT potrzebował przenieść kunszt krawiecki do internetu przy zachowaniu płynnego zakupu na 14 rynkach europejskich.',
          solution:
            'Zbudowaliśmy spokojną narrację wizualną z czytelnym doborem rozmiaru oraz zlokalizowaną ścieżką płatności.',
          deliverables: ['Web Design', 'Art Direction Lookbooka', 'Sklep międzynarodowy'],
        },
      ],
    },
    reviews: {
      kicker: 'OPINIE',
      heading: 'Doceniani przez założycieli i liderów marek.',
      subheading: 'Co mówią nasi partnerzy po wspólnych wdrożeniach.',
      items: [
        {
          id: 'r1',
          quote:
            'NOVA przełożyła dziesięć lat naszej pracy architektonicznej na obecność w sieci, która od pierwszego tygodnia podniosła rangę napływających zapytań.',
          author: 'Klara Lindqvist',
          role: 'Partner Zarządzający',
          company: 'MODO',
          metric: '+140% zapytań w 6 miesięcy',
          rating: 5,
        },
        {
          id: 'r2',
          quote:
            'Od strategii po detale koszyka — ich wyczucie proporcji potroiło naszą konwersję w ciągu dwóch miesięcy od premiery.',
          author: 'Tomasz Zieliński',
          role: 'Co-Founder & CEO',
          company: 'LUMI',
          metric: '3,4x wyższa konwersja',
          rating: 5,
        },
        {
          id: 'r3',
          quote:
            'Rzadko spotyka się zespół równie biegły w pozycjonowaniu biznesowym i precyzyjnym frontendzie. Każdy etap był dowieziony na czas.',
          author: 'Henrik Vestergaard',
          role: 'VP of Product',
          company: 'KOVO',
          metric: '$4.2M pipeline w Q1',
          rating: 5,
        },
        {
          id: 'r4',
          quote:
            'Współpraca z NOVA przypominała dołączenie trójki seniorskich partnerów do naszej firmy. Klarowność nowej strony skróciła nasz cykl sprzedaży.',
          author: 'Marta Kamińska',
          role: 'Head of Brand',
          company: 'NOMA',
          metric: '42% krótszy cykl sprzedaży',
          rating: 5,
        },
      ],
    },
    contact: {
      kicker: 'ROZPOCZNIJ PROJEKT',
      heading: 'Stwórzmy razem coś trwałego.',
      subheading:
        'Opisz swoje cele, harmonogram i zakres. Odpowiadamy w ciągu jednego dnia roboczego z konkretnym planem działania.',
      studioLabel: 'Studia',
      studioAddress: 'Mokotowska 49, Warszawa · Shoreditch High St, Londyn',
      emailLabel: 'E-mail bezpośredni',
      phoneLabel: 'Telefon',
      hoursLabel: 'Dostępność',
      hoursValue: 'Pn–Pt · 09:00–18:00 CET (Terminy Q1/Q2)',
      savedHistoryTitle: 'Twoje ostatnie zapytania',
      clearHistory: 'Wyczyść historię',
      form: {
        nameLabel: 'Imię i nazwisko',
        namePlaceholder: 'Jan Kowalski',
        emailLabel: 'Służbowy e-mail',
        emailPlaceholder: 'jan@firma.pl',
        projectTypeLabel: 'Rodzaj projektu',
        projectTypes: [
          'Web Design',
          'Web Development',
          'UI/UX Design',
          'Branding',
          'Strategia Cyfrowa',
          'Personalizacja Szablonu',
        ],
        messageLabel: 'Krótki opis projektu',
        messagePlaceholder: 'Opowiedz o celach biznesowych, terminie i oczekiwaniach...',
        submitCta: 'Wyślij zapytanie',
        draftSavedHint: 'Szkic zapisuje się automatycznie w przeglądarce.',
        successTitle: 'Zapytanie wysłane',
        successBody: 'Dziękujemy za wiadomość. Nasz zespół seniorski przeanalizuje brief i odpowie w ciągu 24 godzin.',
        sendAnother: 'Wyślij kolejne zapytanie',
        errors: {
          name: 'Podaj imię i nazwisko (minimum 2 znaki).',
          email: 'Podaj poprawny adres e-mail.',
          message: 'Opisz krótko swój projekt (minimum 10 znaków).',
        },
      },
    },
    footer: {
      tagline: 'Strategia, design i technologia dla ambitnych marek.',
      credit: 'Zaprojektowano w systemie WebScale NOVA.',
      rights: 'Wszelkie prawa zastrzeżone.',
    },
  },
};
