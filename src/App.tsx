import { useEffect, useState } from 'react';
import { Globe, Phone } from 'lucide-react';
import { BookingForm } from './components/BookingForm';
import { WhatsAppIcon } from './components/VehicleIcons';
import {
  TRANSLATIONS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
  type Language,
} from './i18n/translations';

const HERO_IMAGE_PATH = '/src/assets/images/taxi_sedan_pickup_1796416932083.jpg';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [imageError, setImageError] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    document.title =
      language === 'ar'
        ? 'تاكسي مسار — احجز مشوارك عبر واتساب'
        : 'Masar Taxi — Book a Ride via WhatsApp';
  }, [language, t.dir]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div dir={t.dir} className="min-h-screen flex flex-col bg-[#F5F8F6] text-slate-900">
      {/* Top Navigation Bar */}
      <header className="border-b border-emerald-950/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#047857] text-white shadow-xs"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M4 13.5L7.5 6.5H12.5L16 13.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 6.5V15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="2 2.5"
                />
              </svg>
            </span>
            <span>{t.brandName}</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#16A34A] shrink-0" />
              <span>{WHATSAPP_DISPLAY_NUMBER}</span>
            </a>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-emerald-950/15 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-emerald-50/70 hover:border-emerald-700/35 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-[#047857] shrink-0" aria-hidden="true" />
              <span>{t.switchLangLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6 lg:items-start">
            {/* Block A: Deep Emerald Green Intro Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-[#064E3B] to-[#047857] px-6 py-6 sm:px-8 sm:py-8 text-white shadow-lg shadow-emerald-950/15 lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <div className="mb-3 h-1 w-10 rounded-full bg-emerald-300" aria-hidden="true" />
              <h1
                className="text-2xl font-bold tracking-tight text-white sm:text-[2rem] lg:text-[2.25rem] leading-[1.2]"
                style={{ textWrap: 'balance' }}
              >
                {t.heroTitle}
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-emerald-50/90">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Block B: Booking Form (Directly below intro on mobile, primary right column on desktop) */}
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
              <BookingForm language={language} />
            </div>

            {/* Block C: Executive Sedan Showcase & 3-Step Guide */}
            <div className="overflow-hidden rounded-3xl border border-emerald-950/10 bg-white shadow-sm lg:col-span-5 lg:col-start-1 lg:row-start-2">
              <div className="aspect-[16/10] w-full bg-emerald-50 overflow-hidden">
                {!imageError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt={t.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 text-center">
                    <span className="text-sm font-medium text-emerald-900">{t.brandName}</span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7">
                <h2 className="text-sm font-bold tracking-tight text-slate-900">
                  {t.stepsTitle}
                </h2>
                <ol className="mt-4 divide-y divide-slate-100">
                  {t.steps.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-baseline gap-3.5 py-3 first:pt-0 last:pb-0 text-sm text-slate-600"
                    >
                      <span className="font-bold text-[#047857] tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-emerald-950/10 bg-white pb-20 sm:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium text-slate-700">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#16A34A] shrink-0" />
            <span>{t.footer.directWhatsApp}:</span>
            <span dir="ltr" className="tabular-nums font-semibold text-slate-800">
              {WHATSAPP_DISPLAY_NUMBER}
            </span>
          </a>
        </div>
      </footer>

      {/* Floating Direct Call & WhatsApp Pop-up Buttons */}
      <div
        aria-label={t.footer.directWhatsApp}
        className="fixed bottom-4 end-4 z-40 flex flex-row sm:flex-col items-end gap-2.5 sm:bottom-6 sm:end-6"
      >
        <a
          href={`tel:+${WHATSAPP_NUMBER}`}
          aria-label={t.floatingButtons.callLabel}
          title={t.floatingButtons.callLabel}
          className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#064E3B] text-white shadow-lg shadow-emerald-950/25 ring-1 ring-white/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#047857] focus:outline-none focus:ring-3 focus:ring-emerald-700/40"
        >
          <span className="pointer-events-none hidden sm:block absolute end-14 whitespace-nowrap rounded-lg bg-[#064E3B] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            {t.floatingButtons.callLabel}
          </span>
          <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floatingButtons.whatsappLabel}
          title={t.floatingButtons.whatsappLabel}
          className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-emerald-600/30 ring-1 ring-white/20 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] focus:outline-none focus:ring-3 focus:ring-emerald-600/40"
        >
          <span className="pointer-events-none hidden sm:block absolute end-14 whitespace-nowrap rounded-lg bg-[#064E3B] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            {t.floatingButtons.whatsappLabel}
          </span>
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
        </a>
      </div>
    </div>
  );
}
