import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Trash2 } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/content';

export interface ContactDraft {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface SubmittedInquiry extends ContactDraft {
  id: string;
  submittedAt: string;
}

interface ContactAndFooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  content: LocalizedContent;
  preselectedProjectType: string | null;
  onClearPreselect: () => void;
}

const DRAFT_STORAGE_KEY = 'nova_contact_draft';
const HISTORY_STORAGE_KEY = 'nova_submitted_inquiries';

export function ContactAndFooter({
  lang,
  onChangeLang,
  content,
  preselectedProjectType,
  onClearPreselect,
}: ContactAndFooterProps) {
  const { contact, footer } = content;

  const [draft, setDraft] = useState<ContactDraft>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ContactDraft>;
        return {
          name: parsed.name ?? '',
          email: parsed.email ?? '',
          projectType: parsed.projectType ?? contact.form.projectTypes[0],
          message: parsed.message ?? '',
        };
      }
    } catch {
      // Ignore storage read failure
    }
    return {
      name: '',
      email: '',
      projectType: contact.form.projectTypes[0],
      message: '',
    };
  });

  const [history, setHistory] = useState<SubmittedInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync preselected service or customization request
  useEffect(() => {
    if (!preselectedProjectType) return;
    setSubmitted(false);
    setDraft((prev) => {
      const matched =
        contact.form.projectTypes.find(
          (t) => t.toLowerCase() === preselectedProjectType.toLowerCase()
        ) ?? contact.form.projectTypes[0];
      return { ...prev, projectType: matched };
    });
    onClearPreselect();
  }, [preselectedProjectType, contact.form.projectTypes, onClearPreselect]);

  // Persist draft in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage write failure
    }
  }, [draft]);

  // Persist history in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage write failure
    }
  }, [history]);

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (draft.name.trim().length < 2) {
      nextErrors.name = contact.form.errors.name;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(draft.email.trim())) {
      nextErrors.email = contact.form.errors.email;
    }
    if (draft.message.trim().length < 10) {
      nextErrors.message = contact.form.errors.message;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: SubmittedInquiry = {
      ...draft,
      id: `${Date.now()}`,
      submittedAt: new Date().toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setHistory((prev) => [record, ...prev].slice(0, 5));
    setDraft({
      name: '',
      email: '',
      projectType: contact.form.projectTypes[0],
      message: '',
    });
    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E6E2DA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B58C72]">
                {contact.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-tight text-[#171717] [text-wrap:balance]">
                {contact.heading}
              </h2>
              <p className="text-base text-[#5C5B57] leading-relaxed">{contact.subheading}</p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#E6E2DA] text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#B58C72] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#78746C]">
                    {contact.studioLabel}
                  </p>
                  <p className="mt-0.5 text-[#171717]">{contact.studioAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#B58C72] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#78746C]">
                    {contact.emailLabel}
                  </p>
                  <a
                    href="mailto:hello@nova.studio"
                    className="mt-0.5 inline-block text-[#171717] hover:text-[#B58C72] transition-colors"
                  >
                    hello@nova.studio
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#B58C72] mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#78746C]">
                    {contact.phoneLabel}
                  </p>
                  <a
                    href="tel:+48224001820"
                    className="mt-0.5 inline-block text-[#171717] hover:text-[#B58C72] transition-colors tabular-nums"
                  >
                    +48 22 400 18 20
                  </a>
                </div>
              </div>

              <div className="pt-2 text-xs text-[#6B6760]">
                <span className="font-semibold text-[#171717]">{contact.hoursLabel}: </span>
                {contact.hoursValue}
              </div>
            </div>

            {/* Saved Inquiries History from LocalStorage */}
            {history.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E6E2DA] p-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display font-semibold text-xs uppercase tracking-[0.14em] text-[#6B6760]">
                    {contact.savedHistoryTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="inline-flex items-center gap-1 text-xs text-[#6B6760] hover:text-[#171717] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{contact.clearHistory}</span>
                  </button>
                </div>
                <ul className="divide-y divide-[#E6E2DA]/70 text-xs">
                  {history.map((item) => (
                    <li key={item.id} className="py-2 flex items-center justify-between gap-3">
                      <span className="font-medium text-[#171717] truncate">
                        {item.projectType} · {item.name}
                      </span>
                      <span className="text-[#78746C] shrink-0 tabular-nums">
                        {item.submittedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[28px] border border-[#E6E2DA] p-6 sm:p-9 lg:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#B58C72]/15 text-[#B58C72] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#171717]">
                    {contact.form.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5C5B57] max-w-md mx-auto leading-relaxed">
                    {contact.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex items-center justify-center bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    {contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5B57] mb-2"
                      >
                        {contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={draft.name}
                        onChange={(e) => {
                          setDraft((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm text-[#171717] placeholder:text-[#9A958C] focus:outline-none focus:border-[#171717] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5B57] mb-2"
                      >
                        {contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={draft.email}
                        onChange={(e) => {
                          setDraft((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={contact.form.emailPlaceholder}
                        className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm text-[#171717] placeholder:text-[#9A958C] focus:outline-none focus:border-[#171717] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5B57] mb-2"
                    >
                      {contact.form.projectTypeLabel}
                    </label>
                    <select
                      id="contact-type"
                      value={draft.projectType}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, projectType: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm text-[#171717] focus:outline-none focus:border-[#171717] transition-colors cursor-pointer"
                    >
                      {contact.form.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5B57] mb-2"
                    >
                      {contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={draft.message}
                      onChange={(e) => {
                        setDraft((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={contact.form.messagePlaceholder}
                      className="w-full rounded-xl border border-[#DDD8CE] bg-[#FAF9F6] px-4 py-3 text-sm text-[#171717] placeholder:text-[#9A958C] focus:outline-none focus:border-[#171717] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#78746C]">{contact.form.draftSavedHint}</p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#2C2C2C] text-[#FAF9F6] text-sm font-medium px-7 py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58C72]"
                    >
                      <span>{contact.form.submitCta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E6E2DA] bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <a
                href="#top"
                className="font-display font-bold text-lg uppercase tracking-[0.22em] text-[#171717]"
              >
                NOVA
              </a>
              <p className="text-sm text-[#5C5B57]">{footer.tagline}</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#5C5B57]">
              <a href="#about" className="hover:text-[#171717] transition-colors">
                {content.nav.about}
              </a>
              <a href="#services" className="hover:text-[#171717] transition-colors">
                {content.nav.services}
              </a>
              <a href="#work" className="hover:text-[#171717] transition-colors">
                {content.nav.work}
              </a>
              <a href="#reviews" className="hover:text-[#171717] transition-colors">
                {content.nav.reviews}
              </a>
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'en' ? 'pl' : 'en')}
                className="text-xs font-semibold uppercase tracking-wider text-[#171717] border border-[#E6E2DA] rounded-full px-3 py-1 bg-white hover:bg-[#EFECE5] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Polski' : 'English'}
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E6E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78746C]">
            <p>© {new Date().getFullYear()} NOVA Studio. {footer.rights}</p>
            <p>{footer.credit}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
